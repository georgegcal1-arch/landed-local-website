/** The calculator's arithmetic and wording. No page access, so it can be checked on its own. */
import calculator, { type ProblemId } from "../config/calculator.ts";

export type FieldId = "jobValue" | "callsPerWeek" | "leadsPerMonth" | "slowMonths" | "slowJobs" | "officeHours";

export const fieldLimits: Record<FieldId, number> = {
  jobValue: calculator.limits.jobValue,
  callsPerWeek: calculator.limits.count,
  leadsPerMonth: calculator.limits.count,
  slowMonths: calculator.limits.slowMonths,
  slowJobs: calculator.limits.count,
  officeHours: calculator.limits.hours,
};

export interface Answers {
  picked: ProblemId[];
  /** Raw text exactly as typed. */
  values: Partial<Record<FieldId, string>>;
  callsOutOf: number;
  leadsOutOf: number;
}

/** null = empty. Commas are accepted only as thousands separators. */
export function readNumber(raw: string | undefined, max: number): { value: number | null; error: string } {
  const text = (raw ?? "").trim().replace(/^\$\s*/, "");
  if (!text) return { value: null, error: "" };
  if (!/^(\d+|\d{1,3}(,\d{3})+)(\.\d*)?$|^\.\d+$/.test(text)) return { value: null, error: calculator.errors.invalid };
  const value = Number(text.replace(/,/g, ""));
  if (value > max) return { value: null, error: calculator.errors.tooHigh.replace("{max}", max.toLocaleString("en-US")) };
  return { value, error: "" };
}

export function money(amount: number): string {
  const step = amount < 1000 ? 10 : amount < 10000 ? 100 : 1000;
  return "$" + (Math.round(amount / step) * step).toLocaleString("en-US");
}

export interface Line { id: ProblemId; name: string; value: string; small: string; helps: string }
export interface Estimate { lines: Line[]; biggest: string; total: string }

export function estimate(answers: Answers): Estimate {
  const copy = calculator.results;
  const read = (id: FieldId) => readNumber(answers.values[id], fieldLimits[id]).value;
  const job = read("jobValue");
  const lines: Line[] = [];
  /** Unrounded monthly dollars, used for the biggest leak and the total. */
  const monthly: Partial<Record<ProblemId, number>> = {};
  let hoursAYear: number | null = null;

  for (const problem of calculator.problems) {
    if (!answers.picked.includes(problem.id)) continue;
    let value = "";
    let small = "";
    if (problem.id === "calls") {
      const calls = read("callsPerWeek");
      if (job !== null && calls !== null) {
        monthly.calls = (calls * calculator.WEEKS_PER_MONTH * job) / answers.callsOutOf;
        value = copy.monthly.replace("{amount}", money(monthly.calls));
      }
    } else if (problem.id === "leads") {
      const leads = read("leadsPerMonth");
      if (job !== null && leads !== null) {
        monthly.leads = (leads * job) / answers.leadsOutOf;
        value = copy.monthly.replace("{amount}", money(monthly.leads));
      }
    } else if (problem.id === "slow") {
      const months = read("slowMonths");
      const jobs = read("slowJobs");
      if (job !== null && months !== null && jobs !== null) {
        monthly.slow = (months * jobs * job) / 12;
        // With no slow months there is nothing lost in one.
        value = copy.slow.replace("{amount}", money(months > 0 ? jobs * job : 0));
      }
    } else if (problem.id === "office") {
      const hours = read("officeHours");
      if (hours !== null) {
        hoursAYear = hours * calculator.WORK_WEEKS_PER_YEAR;
        const shown = Math.round(hoursAYear);
        value = (shown === 1 ? copy.hour : copy.hours).replace("{hours}", shown.toLocaleString("en-US"));
        const weeks = Math.floor(hoursAYear / calculator.HOURS_PER_WORK_WEEK);
        if (weeks >= 1) small = (weeks === 1 ? copy.week : copy.weeks).replace("{weeks}", String(weeks));
      }
    } else {
      value = copy.info;
    }
    if (value) lines.push({ id: problem.id, name: problem.name, value, small, helps: problem.helps });
  }

  // Highest monthly dollars wins; a tie keeps the earlier problem.
  let leak: ProblemId | undefined;
  let most = 0;
  for (const id of ["calls", "leads", "slow"] as const) {
    if ((monthly[id] ?? 0) > most) { most = monthly[id]!; leak = id; }
  }
  if (!leak && hoursAYear) leak = "office";
  if (!leak && answers.picked.includes("info")) leak = "info";

  const both = monthly.calls !== undefined && monthly.leads !== undefined;
  return {
    lines,
    biggest: leak ? copy.biggest.replace("{name}", calculator.problems.find((p) => p.id === leak)!.name) : "",
    total: both ? copy.monthly.replace("{amount}", money(monthly.calls! + monthly.leads!)) : "",
  };
}
