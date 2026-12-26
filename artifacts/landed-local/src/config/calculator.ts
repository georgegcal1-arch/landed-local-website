/** Every number and word the /calculator page uses. Change them here. */

export type ProblemId = "calls" | "leads" | "slow" | "office" | "info";

const calculator = {
  /** Weeks counted in one month (missed calls). */
  WEEKS_PER_MONTH: 4,
  /** Working weeks counted in one year (office work). */
  WORK_WEEKS_PER_YEAR: 50,
  /** Hours in one full work week, used to turn yearly hours into weeks. */
  HOURS_PER_WORK_WEEK: 40,
  /** "If you'd answered, how many would have turned into jobs?" 5 means 1 in 5. */
  missedCallOptions: { outOf: [10, 5, 3], defaultOutOf: 5 },
  /** "How many might still say yes?" 20 means 1 in 20. */
  oldLeadOptions: { outOf: [20, 10, 5], defaultOutOf: 20 },
  /** Highest answer each question accepts. */
  limits: { jobValue: 500000, count: 1000, hours: 80, slowMonths: 12 },

  /** Top of the page. */
  header: {
    eyebrow: "FIND THE LEAK",
    title: "What’s slipping through the cracks?",
    subline: "Tap what sounds like your business. You'll get a rough number in about a minute.",
    note: "Ballpark is fine. Your numbers stay in your browser.",
  },
  /** Heading over the five cards. */
  picker: { heading: "What sounds like you?", hint: "Pick as many as you want." },

  /** The five problems, in order. Ties for "biggest leak" go to the one listed first. */
  problems: [
    { id: "calls", title: "Missed calls", name: "Missed calls", text: "The phone rings while you're busy or closed.", helps: "What helps: every call gets answered, even nights and weekends." },
    { id: "leads", title: "Leads and estimates that go quiet", name: "Leads and estimates", text: "Nobody got back to them, or nobody followed up.", helps: "What helps: new leads called back fast, old estimates followed up." },
    { id: "slow", title: "Slow months", name: "Slow months", text: "Some months are packed, others aren't.", helps: "What helps: ads you can turn up when it's slow, plus old customers." },
    { id: "office", title: "Office work at night", name: "Office work", text: "Estimates, invoices and paperwork after dinner.", helps: "What helps: invoices, estimates and reminders that send themselves." },
    { id: "info", title: "Info all over the place", name: "Info all over the place", text: "Calls, texts, notes and jobs in different spots.", helps: "What helps: one place for every call, text and job, or a tool built for how you work." },
  ] as { id: ProblemId; title: string; name: string; text: string; helps: string }[],

  /** Questions, labels and the grey example text inside empty fields. */
  questions: {
    jobValue: { label: "What's an average job worth?", placeholder: "e.g. 1,500" },
    callsPerWeek: { label: "About how many calls do you miss in a week?", placeholder: "e.g. 5" },
    callsShare: { label: "If you'd answered, how many would have turned into jobs?" },
    leadsPerMonth: { label: "About how many leads and estimates go quiet in a month?", placeholder: "e.g. 10" },
    leadsShare: { label: "With good follow-up, how many might still say yes?" },
    slowMonths: { label: "How many slow months do you get in a year?", placeholder: "e.g. 3" },
    slowJobs: { label: "In a slow month, how many more jobs could you take on?", placeholder: "e.g. 4" },
    officeHours: { label: "About how many hours a week goes to office work at night or on weekends?", placeholder: "e.g. 5" },
    infoNote: "No math needed for this one.",
  },
  /** Short messages shown under a field. {max} is the limit above. */
  errors: {
    tooHigh: "That's more than this calculator handles. Try {max} or less.",
    invalid: "Please use a number, 0 or higher.",
  },
  /** Words on the results card. {amount}, {hours}, {weeks} and {name} are filled in. */
  results: {
    title: "Your estimate",
    empty: "Pick a problem and your estimate shows up here.",
    biggest: "Biggest leak: {name}",
    monthly: "About {amount} a month",
    slow: "About {amount} in each slow month",
    hours: "About {hours} hours a year",
    hour: "About {hours} hour a year",
    weeks: "That's about {weeks} full work weeks.",
    week: "That's about {weeks} full work week.",
    info: "Worth a look",
    totalLabel: "Slipping through:",
    note: "This is a rough estimate from your own numbers. It's job revenue before your costs, not a promise of results.",
  },
  /** Buttons under the results (the booking button label comes from site.ts). */
  next: {
    reassurance: "30 minutes · No pressure · Clear numbers",
    copy: "Copy my numbers",
    copied: "Copied",
    copyBlocked: "Copying is blocked here. Select the text below and copy it.",
    startOver: "Start over",
    summaryTitle: "My rough estimate",
    picked: "Problems picked",
    answers: "My answers",
    results: "Results",
  },
  /** Home page link to this page. */
  homeLink: "Or get a rough number yourself →",
  path: "/calculator",
};

export default calculator;
