import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { registerBookingSuccess } from "../src/scripts/booking-success.ts";

const originalLog = console.log;
const messages = [];
console.log = (message) => messages.push(message);
function setup() {
  const registrations = [];
  const destinations = [];
  registerBookingSuccess((...args) => registrations.push(args), "/before-our-call", (path) => destinations.push(path), "landed-local-0");
  assert.deepEqual(registrations.map(([method, config]) => [method, config.action]), [
    ["on", "bookingSuccessfulV2"], ["on", "bookingSuccessful"],
  ]);
  assert.equal(destinations.length, 0);
  return { callbacks: registrations.map(([, config]) => config.callback), destinations };
}
for (const first of [0, 1]) {
  const { callbacks, destinations } = setup();
  callbacks[first]({ detail: { data: { uid: "private-uid", email: "not-in-url@example.test", booking: { status: "ACCEPTED" } } } });
  callbacks[1 - first]({ detail: { data: { uid: "private-uid" } } });
  callbacks[first]();
  assert.deepEqual(destinations, ["/before-our-call"], "both event orders navigate once without booking details");
}
const blocked = [
  { isReschedule: true }, { isRescheduled: true }, { isReschedule: "true" },
  { rescheduleUid: "old-uid" }, { rescheduledFromUid: "old-uid" },
  { rescheduledFromBookingId: 123 }, { status: "CANCELLED" }, { status: "CANCELED" },
  { status: "RESCHEDULED" }, { isCancellation: true }, { type: "bookingCancelled" },
  { triggerEvent: "BOOKING_RESCHEDULED" }, { action: "bookingCancelled" },
];
for (const payload of blocked) {
  for (const wrap of [(data) => data, (data) => ({ data }), (data) => ({ detail: { data } }), (data) => ({ detail: { data: { booking: data } } })]) {
    const { callbacks, destinations } = setup();
    callbacks.forEach((callback) => callback(wrap(payload)));
    assert.deepEqual(destinations, [], `must ignore ${JSON.stringify(payload)}`);
    callbacks[0]({ detail: { data: { isReschedule: false } } });
    assert.deepEqual(destinations, ["/before-our-call"], "ignored events do not consume the one-time redirect");
  }
}
assert.ok(messages.some((text) => text.includes("attached (landed-local-0)")));
assert.ok(messages.some((text) => text.includes("bookingSuccessfulV2 fired")));
assert.ok(messages.some((text) => text.includes("bookingSuccessful fired")));
assert.ok(!messages.some((text) => /private-uid|example.test/.test(text)), "console logs contain no booking data");
console.log = originalLog;

const embed = await readFile(new URL("../src/scripts/booking-embed.ts", import.meta.url), "utf8");
assert.match(embed, /const namespace = `landed-local-\$\{index\}`/);
assert.match(embed, /const api = cal\.ns\[namespace\]/);
assert.match(embed, /window\.location\.pathname\.replace\([^;]+=== site\.booking\.bookPath\) \{\s*registerBookingSuccess\(api/);
assert.ok(embed.includes("window.top.location.href = new URL(path, window.location.href).href"));
assert.ok(embed.indexOf("registerBookingSuccess(api") < embed.indexOf('api("inline"'), "listeners precede inline setup");
assert.ok(!embed.includes("window.location.assign"));
console.log("Booking redirect passed: namespaced V2 and legacy success, both event orders, duplicate suppression, reschedule/cancel guards, top-level navigation and private URLs.");
