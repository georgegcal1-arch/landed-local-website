/** Booking copy and destinations shared by the site and its temporary shell. */
const booking = {
  /** Main consultation invitation. */
  buttonLabel: "Book a Consultation",
  /** Short wording for compact booking buttons. */
  shortLabel: "Book a Consultation",
  /** shorter label for the desktop header button only */
  headerLabel: "Book a Consultation",
  /** Reassurance beside the booking invitation. */
  reassurance: "30 minutes · With George · No pitch deck",
  /** Booking-page reassurance explains the consultation's practical outcome. */
  bookReassurance: "30 minutes. We'll find where jobs are slipping through and what it's costing you.",
  /** Name of the consultation. */
  callName: "Consultation",
  /** The same consultation outcomes on the hero ticket and booking surface. */
  callItems: ["How leads come in today, and where they slip through", "A rough dollar number on what that's costing you", "What fixing it looks like, and what it would take"],
  preparationItems: [
    "About how many calls and new leads you get a week",
    "Your average job value",
    "Who answers the phone now, and what happens after hours",
    "About how many open estimates or old leads are sitting there",
    "The software you run on (scheduling, CRM, invoicing)",
    "The 2–3 things eating your time or costing you jobs right now",
  ],
  preparationNote: "Ballpark is fine.",
  agendaItems: [
    { label: "How leads come in, and where jobs and hours slip through", value: "~10 min" },
    { label: "A dollar number on what it’s costing you", value: "~5 min" },
    { label: "What fixing it looks like, and what it would take", value: "~10 min" },
    { label: "An honest yes, or “not yet”", value: "~5 min" },
  ],
  afterBookingSteps: [
    { number: "01", title: "Confirm the invite", text: "Accept the calendar invite and click ‘I know this sender’ so reminders don’t land in spam." },
    { number: "02", title: "Watch the short video", text: "It opens right after you book, and it's in your confirmation email: who we are, what we build and how the call works." },
    { number: "03", title: "Join from a computer", text: "On time, with 30 minutes free. I’ll be sharing my screen." },
  ],
  /** Cal.com event used by the future booking embed. */
  calLink: "https://cal.com/george-at-landed-local-u6v7fc/missed-jobs-review",
  /** Local booking page. */
  bookPath: "/book",
  /** Home booking controls use the standalone page, not an in-page section. */
  homeAnchor: "/book",
};

const BRAND = "/brand/";

export const site = {
  /** Site-wide URLs and default sharing information. */
  site: {
    /** Canonical domain without a trailing slash. */
    url: "https://www.landedlocal.com",
    /** Default search and social description for pages without their own. */
    defaultDescription: "Landed Local finds where local service businesses lose jobs and time, then builds the systems that fix it. Book a 30-minute consultation with George.",
    /** Default social share image under public. */
    ogImage: "/og-landed-local.png",
    ogImageAlt: "Landed Local — Land more local jobs. Systems for local service businesses",
  },
  /** Existing brand assets; keep the original files and aliases. */
  brand: {
    /** SVG favicon for modern browsers. */
    faviconSvg: BRAND + "favicon_1793055255722.svg",
    /** Legacy browser favicon. */
    faviconIco: BRAND + "favicon_1793055255721.ico",
    /** Small browser-tab icon. */
    favicon16: BRAND + "favicon-16_1793055255722.png",
    /** Standard browser-tab icon. */
    favicon32: BRAND + "favicon-32_1793055255723.png",
    /** Larger browser-tab icon. */
    favicon48: BRAND + "favicon-48_1793055255723.png",
    /** Apple home-screen icon. */
    appleTouchIcon: BRAND + "apple-touch-icon-180_1793055255720.png",
    /** Small app icon. */
    appIcon192: BRAND + "app-icon-192_1793055255719.png",
    /** Large app icon. */
    appIcon512: BRAND + "app-icon-512_1793055255720.png",
    /** Header logo for light backgrounds. */
    headerLogo: BRAND + "website-header-logo.svg",
    /** Reversed logo for dark backgrounds. */
    logoReversed: BRAND + "landed-local_logo-horizontal_reversed.svg",
    /** Orange brand profile tile. */
    profilePhoto: BRAND + "profile-picture-1080_orange_1793055255725.png",
    /** Dark brand profile tile. */
    profilePhotoDark: BRAND + "profile-picture-1080_dark.png",
  },
  /** Public business identity and service area. */
  business: {
    /** Public business name. */
    name: "Landed Local",
    /** Registered legal name. */
    legalName: "Landed Local LLC",
    /** Short business tagline. */
    tagline: "Land more local jobs.",
    /** Owner's public name; use first name only. */
    owner: "George",
    /** First name for friendly copy. */
    ownerFirst: "George",
    /** Home city. */
    city: "Columbus",
    /** Home state. */
    state: "Ohio",
    /** Postal abbreviation for the state. */
    stateCode: "OH",
    /** Country code for structured data. */
    countryCode: "US",
    /** Public description of the service area. */
    serviceArea: "Columbus and Central Ohio",
  },
  /** Ways to contact the business. */
  contact: {
    /** Phone number shown to visitors. */
    phoneDisplay: "614-321-8001",
    /** Tap-to-call destination. */
    phoneHref: "tel:+16143218001",
    /** Tap-to-text destination. */
    smsHref: "sms:+16143218001",
    /** Business email address. */
    email: "george@landedlocal.com",
  },
  /** Main audience shown in the agency copy. */
  audienceLine: "For local service businesses",
  /** Invitation for home-service businesses outside the starting niches. */
  otherTradesLine: "Run a different home-service business? The same systems work for plumbing, foundation, restoration and more. Book a call and we'll tell you honestly if it fits.",
  /** Shared booking wording and destinations. */
  booking,
  /** Hidden preparation page for people who have already booked. */
  preCall: {
    path: "/before-our-call",
  },
  /** Optional welcome video; keep both settings empty/off until approved. */
  welcomeVideo: {
    show: false,
    videoId: "",
    heading: "Meet George in 60 seconds.",
    text: "Who I am and how I help local service businesses.",
  },
  /** Tool compatibility shown on the future agency site. */
  tools: {
    /** Whether the tools strip is visible. */
    show: true,
    /** Heading above the tools list. */
    label: "Works with the tools you already run",
    /** Only list tools the development team connects to. */
    names: ["GoHighLevel", "Jobber", "ServiceTitan", "Housecall Pro", "QuickBooks", "Google Calendar"],
  },
  /** Optional local review research. */
  proof: {
    /** The old Columbus review readout; off until the niches are picked. */
    show: false,
    /** Main research figure. */
    value: "51%",
    /** Explanation of the research figure. */
    text: "We read 285 one- and two-star reviews of Columbus home-service companies. For local service businesses, 51% came down to a call nobody returned or an appointment nobody kept.",
    /** Attribution for the research. */
    source: "Landed Local review research, November 2026",
  },
  /** Results from the development team's past builds, never Landed Local's own clients; no city names or company sizes. */
  caseStudies: {
    show: true,
    eyebrow: "PROOF",
    heading: "Systems built by our partner developers",
    note: "Past builds by our partner development team for other home-service companies. The same team builds yours. Results vary by business.",
    stamp: "COMPLETED",
    cards: [
      { number: "0417", trade: "Service company", system: "Virtual receptionist + speed-to-lead", label: "Calls answered", value: "40% → 95%" },
      { number: "0418", trade: "Electrical contractor", system: "Custom bid analyzer", label: "Bid review", value: "2 days → 4 min" },
      { number: "0419", trade: "Plumbing company", system: "Internal knowledge assistant", label: "New-tech onboarding", value: "1 month → 1 week" },
    ],
  },
  /** example conversation in the hero; swap the business and job when the niche changes */
  heroDemo: {
    /** Whether the hero shows the example phone (false shows the consultation ticket). */
    show: true,
    /** Eyebrow label above the phone. */
    label: "Example",
    /** Example business answering the missed call. */
    businessName: "Riverside Heating & Air",
    /** Example caller number; not a real contact or demo line. */
    callerNumber: "(555) 014-2290",
    /** Time of the missed call. */
    missedCallTime: "7:42 PM",
    /** Note under the missed call. */
    missedCallNote: "You're on a job.",
    /** Text messages, in order. */
    messages: [
      { from: "business", text: "Hi, it's Riverside Heating & Air. Sorry we missed you! How can we help?" },
      { from: "customer", text: "AC died again and it's 88° in here. Can someone quote a new one?" },
      { from: "business", text: "Free estimate tomorrow at 9:00 AM or 2:30 PM?" },
      { from: "customer", text: "9 works." },
      { from: "business", text: "Booked for 9:00 AM tomorrow. Reminder coming tonight." },
    ] as { from: "business" | "customer"; text: string }[],
    /** Work-order title on the booked ticket. */
    ticketTitle: "AC replacement estimate",
    /** Booked time on the ticket. */
    ticketTime: "Tomorrow · 9:00 AM",
    /** Estimated value of the example job, not a service price. */
    ticketValueLabel: "Est. job value",
    ticketValue: "$8,500",
    /** Stamp wording on the booked ticket. */
    stamp: "LANDED",
  },
  /** Optional founder photography. */
  photos: {
    /** When null, show the orange brand tile. */
    founder: null as string | null,
  },
  /** Reserved demo settings; nothing uses these yet. */
  demo: {
    /** Whether a future demo number may be shown. */
    showDemo: false,
    /** Future demo number; leave empty until approved. */
    demoPhone: "",
  },
  /** Reserved promise copy; nothing uses this yet. */
  promise: {
    /** Whether a future promise may be shown. */
    show: false,
    /** Future approved promise wording. */
    text: "",
  },
  /** Temporary header, footer and phone-bar settings. */
  shell: {
    /** Main navigation; retired pages have been removed. */
    nav: [
      {
        /** Navigation text. */
        label: "Book a Consultation",
        /** Destination page. */
        href: booking.bookPath,
      },
    ],
    /** Pages listed in the footer. */
    footerPages: [
      {
        /** Navigation text. */
        label: "Home",
        /** Destination page. */
        href: "/",
      },
      {
        /** Navigation text. */
        label: "Book a Consultation",
        /** Destination page. */
        href: booking.bookPath,
      },
    ],
    /** Temporary shell buttons read the shared booking settings. */
    cta: {
      /** Full button text. */
      label: booking.buttonLabel,
      /** Compact button text. */
      shortLabel: booking.shortLabel,
      /** Local booking destination. */
      href: booking.bookPath,
    },
    /** Privacy page destination. */
    privacyHref: "/privacy",
    /** Terms page destination. */
    termsHref: "/terms",
    /** Copyright year. */
    year: 2026,
    /** Existing footer note, retained until the footer step. */
    sampleNote: "This site is a sample of my work. I designed and built it myself.",
    /** Hide the phone bar on the booking page. */
    hideActionBarOn: [booking.bookPath],
  },
  /** Optional analytics settings. */
  analytics: {
    /** Existing Cloudflare token; null keeps analytics off. */
    cloudflareToken: null as string | null,
  },
};

/** Shape of the shared settings for consumers that need a type. */
export type SiteConfig = typeof site;

export default site;
