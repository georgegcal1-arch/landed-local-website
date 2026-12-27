export interface CaseStudyMetric {
  label: string;
  before: string;
  after: string;
  timePeriod: string;
}

export interface CaseStudy {
  slug: string;
  company: string;
  trade: string;
  city: string;
  summary: string;
  problem: string;
  built: string[];
  numbers: CaseStudyMetric[];
  quote: {
    text: string;
    name: string;
    role: string;
  };
  permission: boolean;
  published: boolean;
}

export const caseStudies: CaseStudy[] = [
  {
    slug: "sample",
    company: "[Company name]",
    trade: "[Trade]",
    city: "[City]",
    summary: "[Summary]",
    problem: "[Problem]",
    built: ["[What we built]"],
    numbers: [
      { label: "[Metric]", before: "[Before number]", after: "[After number]", timePeriod: "[Time period]" },
    ],
    quote: {
      text: "[Quote]",
      name: "[Person's name]",
      role: "[Role]",
    },
    permission: false,
    published: false,
  },
];
