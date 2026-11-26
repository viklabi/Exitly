export interface StartupListing {
  id: string;
  name: string;
  tagline: string;
  category:
    | "SaaS"
    | "Mobile app"
    | "Marketplace"
    | "E-commerce"
    | "Newsletter & content"
    | "Browser extension";
  ageYears: number;
  ageBucket: "< 1 yr" | "1-3 yrs" | "3-5 yrs" | "5+ yrs";
  annualProfit: number;
  annualProfitLabel: string;
  askingPrice: number;
  mrr: number;
  threeMoGrowth: number;
  statusBadge?: "Featured" | "Under offer" | "New";
  bookmarked?: boolean;
  techStack: string[];
  location: string;
  iconBg: string;
}

export const CATEGORY_OPTIONS: {
  label: StartupListing["category"];
  count: number;
}[] = [
  { label: "SaaS", count: 612 },
  { label: "Mobile app", count: 184 },
  { label: "Marketplace", count: 97 },
  { label: "E-commerce", count: 221 },
  { label: "Newsletter & content", count: 138 },
  { label: "Browser extension", count: 32 },
];

export const POPULAR_TAGS = [
  "AI tools",
  "Shopify apps",
  "Under $100K",
  "80%+ margin",
  "Newsletters",
];

export const REVENUE_TIERS = [
  { label: "Any", minMrr: 0 },
  { label: "$1K+", minMrr: 1000 },
  { label: "$5K+", minMrr: 5000 },
  { label: "$25K+", minMrr: 25000 },
];

export const AGE_BUCKETS: StartupListing["ageBucket"][] = [
  "< 1 yr",
  "1-3 yrs",
  "3-5 yrs",
  "5+ yrs",
];

export const TECH_STACK_OPTIONS = [
  "Next.js",
  "Node",
  "Laravel",
  "Rails",
  "Django",
  "Swift",
  "Shopify",
  "WordPress",
];

export const BROWSE_LISTINGS: StartupListing[] = [
  {
    id: "pagewise",
    name: "Pagewise",
    tagline: "AI-powered docs search for B2B SaaS...",
    category: "SaaS",
    ageYears: 3,
    ageBucket: "3-5 yrs",
    annualProfit: 133000,
    annualProfitLabel: "$133K/yr",
    askingPrice: 480000,
    mrr: 14200,
    threeMoGrowth: 8.4,
    statusBadge: "Featured",
    bookmarked: true,
    techStack: ["Next.js", "Node"],
    location: "United States",
    iconBg: "bg-indigo-600",
  },
  {
    id: "ledgerly",
    name: "Ledgerly",
    tagline: "Automated bookkeeping for Shopify...",
    category: "SaaS",
    ageYears: 5,
    ageBucket: "5+ yrs",
    annualProfit: 402000,
    annualProfitLabel: "$402K/yr",
    askingPrice: 1350000,
    mrr: 46500,
    threeMoGrowth: 3.8,
    statusBadge: "Under offer",
    bookmarked: false,
    techStack: ["Rails", "Shopify"],
    location: "United States",
    iconBg: "bg-sky-600",
  },
  {
    id: "tidepool-analytics",
    name: "Tidepool Analytics",
    tagline: "Privacy-first, cookieless web analytics",
    category: "SaaS",
    ageYears: 4,
    ageBucket: "3-5 yrs",
    annualProfit: 218000,
    annualProfitLabel: "$218K/yr",
    askingPrice: 720000,
    mrr: 24300,
    threeMoGrowth: 7.2,
    bookmarked: false,
    techStack: ["Next.js", "Node"],
    location: "Europe",
    iconBg: "bg-teal-600",
  },
  {
    id: "forma-studio",
    name: "Forma Studio",
    tagline: "White-label form builder for marketing...",
    category: "SaaS",
    ageYears: 4,
    ageBucket: "3-5 yrs",
    annualProfit: 276000,
    annualProfitLabel: "$276K/yr",
    askingPrice: 920000,
    mrr: 31800,
    threeMoGrowth: 4.2,
    bookmarked: true,
    techStack: ["Next.js", "Node"],
    location: "United States",
    iconBg: "bg-purple-600",
  },
  {
    id: "rankpilot",
    name: "Rankpilot",
    tagline: "Automated SEO content audits for...",
    category: "SaaS",
    ageYears: 2,
    ageBucket: "1-3 yrs",
    annualProfit: 98000,
    annualProfitLabel: "$98K/yr",
    askingPrice: 340000,
    mrr: 11600,
    threeMoGrowth: 5.5,
    statusBadge: "New",
    bookmarked: false,
    techStack: ["Next.js", "Django"],
    location: "United Kingdom",
    iconBg: "bg-amber-500",
  },
  {
    id: "shipnote",
    name: "ShipNote",
    tagline: "Embeddable changelog & release-note...",
    category: "SaaS",
    ageYears: 2,
    ageBucket: "1-3 yrs",
    annualProfit: 52000,
    annualProfitLabel: "$52K/yr",
    askingPrice: 165000,
    mrr: 5400,
    threeMoGrowth: 6.1,
    bookmarked: false,
    techStack: ["Next.js", "Node"],
    location: "Canada",
    iconBg: "bg-indigo-500",
  },
  {
    id: "hireloop",
    name: "Hireloop",
    tagline: "Niche job board for climate-tech...",
    category: "Marketplace",
    ageYears: 1,
    ageBucket: "1-3 yrs",
    annualProfit: 29000,
    annualProfitLabel: "$29K/yr",
    askingPrice: 95000,
    mrr: 3100,
    threeMoGrowth: 14.6,
    statusBadge: "New",
    bookmarked: false,
    techStack: ["Next.js", "Laravel"],
    location: "United States",
    iconBg: "bg-emerald-600",
  },
  {
    id: "tutorly",
    name: "Tutorly",
    tagline: "Peer tutoring marketplace for coding...",
    category: "Marketplace",
    ageYears: 3,
    ageBucket: "3-5 yrs",
    annualProfit: 71000,
    annualProfitLabel: "$71K/yr",
    askingPrice: 260000,
    mrr: 9800,
    threeMoGrowth: 9.7,
    bookmarked: false,
    techStack: ["Next.js", "Node"],
    location: "United States",
    iconBg: "bg-rose-600",
  },
  {
    id: "stackwatch",
    name: "Stackwatch",
    tagline: "Uptime & cron monitoring for indie devs",
    category: "SaaS",
    ageYears: 5,
    ageBucket: "5+ yrs",
    annualProfit: 61000,
    annualProfitLabel: "$61K/yr",
    askingPrice: 185000,
    mrr: 6300,
    threeMoGrowth: -1.2,
    bookmarked: false,
    techStack: ["Next.js", "Rails"],
    location: "Europe",
    iconBg: "bg-slate-700",
  },
];