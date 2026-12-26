// Checks the /calculator arithmetic. Run: pnpm --filter @workspace/landed-local run verify:calculator
import assert from "node:assert/strict";
import { estimate } from "../src/scripts/calculator-math.ts";

const run = (picked, values, callsOutOf = 5, leadsOutOf = 20) => estimate({ picked, values, callsOutOf, leadsOutOf });
const shown = (result) => Object.fromEntries(result.lines.map((line) => [line.id, line.value]));

const a = run(["calls", "leads", "slow", "office"], { jobValue: "5,000", callsPerWeek: "5", leadsPerMonth: "20", slowMonths: "3", slowJobs: "4", officeHours: "10" });
assert.deepEqual(shown(a), { calls: "About $20,000 a month", leads: "About $5,000 a month", slow: "About $20,000 in each slow month", office: "About 500 hours a year" });
assert.equal(a.lines[3].small, "That's about 12 full work weeks.");
assert.equal(a.total, "About $25,000 a month");
assert.equal(a.biggest, "Biggest leak: Missed calls");

const b = run(["calls", "leads"], { jobValue: "450", callsPerWeek: "3", leadsPerMonth: "8" }, 10, 20);
assert.deepEqual([...Object.values(shown(b)), b.total], ["About $540 a month", "About $180 a month", "About $720 a month"]);
const c = run(["calls", "leads"], { jobValue: "1,375", callsPerWeek: "7", leadsPerMonth: "33" }, 5, 10);
assert.deepEqual([...Object.values(shown(c)), c.total], ["About $7,700 a month", "About $4,500 a month", "About $12,000 a month"]);

const office = run(["office"], { officeHours: "10" });
assert.ok(!JSON.stringify(office).includes("$"));
assert.equal(office.total, "");

for (const bad of ["", "-5", "abc", "1,5", "Infinity", "1e9", "500001", "9".repeat(400)]) {
  const r = run(["calls", "leads", "slow", "office"], { jobValue: bad, callsPerWeek: bad, leadsPerMonth: bad, slowMonths: bad, slowJobs: bad, officeHours: bad });
  assert.ok(!/NaN|Infinity/.test(JSON.stringify(r)), bad);
  assert.equal(r.total, "", bad);
}
assert.ok(!/NaN|Infinity/.test(JSON.stringify(run(["calls", "slow", "office"], { jobValue: "0", callsPerWeek: "0", slowMonths: "0", slowJobs: "0", officeHours: "0" }))));
console.log("Calculator checks passed: tests A, B, C, office only, and empty, negative and over-limit answers.");
