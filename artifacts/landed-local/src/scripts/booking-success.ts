type BookingEventApi = (...args: unknown[]) => void;

type Fields = Record<string, unknown>;
const fields = (value: unknown): Fields => value && typeof value === "object" ? value as Fields : {};

/** Cal versions put their booking flags in data or data.booking. Never log payloads. */
export function isNewBooking(event: unknown): boolean {
  const envelope = fields(event);
  const detail = fields(envelope.detail);
  const data = fields(detail.data ?? envelope.data ?? event);
  const candidates = [envelope, detail, data, fields(data.booking)];
  return !candidates.some((item) =>
    ["isReschedule", "isRescheduled", "reschedule", "rescheduled", "isCancellation", "isCancelled", "isCanceled", "cancelled", "canceled"].some((key) => item[key] === true || item[key] === "true") ||
    ["rescheduleUid", "rescheduledFromUid", "rescheduledFromBookingId", "rescheduledFrom", "rescheduledToUid"].some((key) => Boolean(item[key])) ||
    ["status", "type", "action", "triggerEvent"].some((key) => typeof item[key] === "string" && /reschedul|cancel/i.test(item[key] as string)),
  );
}

/** The caller supplies the existing namespaced API, never the global event bus. */
export function registerBookingSuccess(
  api: BookingEventApi,
  destination: string,
  navigate: (path: string) => void,
  namespace: string,
) {
  let navigated = false;
  for (const action of ["bookingSuccessfulV2", "bookingSuccessful"]) {
    api("on", {
      action,
      callback: (event: unknown) => {
        console.log(`[booking] ${action} fired (${namespace}).`);
        if (navigated || !isNewBooking(event)) return;
        navigated = true;
        navigate(destination);
      },
    });
  }
  console.log(`[booking] Success listeners attached (${namespace}): bookingSuccessfulV2, bookingSuccessful.`);
}
