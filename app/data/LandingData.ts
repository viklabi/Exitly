export const HERO_METRICS = [
  { value: "$412M", label: "in closed acquisitions" },
  { value: "2,300+", label: "verified buyers with proof of funds" },
  { value: "38 days", label: "median time from listing to close" },
  { value: "1,140", label: "startups sold since 2021" },
];

export const PROCESS_STEPS = {
  sellers: [
    {
      num: "01",
      shortNum: "1",
      title: "Create your listing",
      desktopDesc:
        "Add your pitch, metrics and asking price. Draft privately until you're ready.",
      mobileDesc:
        "Add your pitch, metrics and asking price. Keep it private until ready.",
      color: "indigo",
    },
    {
      num: "02",
      shortNum: "2",
      title: "Verify your revenue",
      desktopDesc:
        "Connect Stripe, Paddle or your bank. We verify MRR and profit automatically.",
      mobileDesc:
        "Connect Stripe, Paddle or your bank for automatic verification.",
      color: "indigo",
    },
    {
      num: "03",
      shortNum: "3",
      title: "Review offers",
      desktopDesc:
        "Only verified buyers can reach you. Accept, counter or decline in one place.",
      mobileDesc:
        "Only verified buyers can reach you. Accept, counter or decline.",
      color: "indigo",
    },
    {
      num: "04",
      shortNum: "4",
      title: "Close with escrow",
      desktopDesc:
        "Funds are held securely while assets transfer. Get paid when the handover is done.",
      mobileDesc:
        "Funds are held securely and released after handover.",
      color: "emerald",
    },
  ],
  buyers: [
    {
      num: "01",
      shortNum: "1",
      title: "Verify proof of funds",
      desktopDesc:
        "Complete a one-time ID and proof-of-funds check to unlock private founder data rooms.",
      mobileDesc:
        "Complete a quick ID and proof-of-funds check to unlock data rooms.",
      color: "indigo",
    },
    {
      num: "02",
      shortNum: "2",
      title: "Browse verified deals",
      desktopDesc:
        "Filter profitable SaaS, mobile apps, and marketplaces with live Stripe-verified metrics.",
      mobileDesc:
        "Filter profitable startups with live Stripe-verified metrics.",
      color: "indigo",
    },
    {
      num: "03",
      shortNum: "3",
      title: "Request NDA & LOI",
      desktopDesc:
        "Sign an instant one-click NDA to inspect cohorts, churn, and submit structured offers.",
      mobileDesc:
        "Sign an instant NDA to inspect cohorts and submit structured offers.",
      color: "indigo",
    },
    {
      num: "04",
      shortNum: "4",
      title: "Acquire via escrow",
      desktopDesc:
        "Wire funds into escrow, verify code and domain transfer, and release payment safely.",
      mobileDesc:
        "Wire funds into escrow and release payment once assets transfer.",
      color: "emerald",
    },
  ],
};

export const FEATURED_LISTINGS = [
  {
    id: "pagewise",
    name: "Pagewise",
    tag: "SaaS",
    tagline: "AI-powered docs search for B2B SaaS teams",
    askingPrice: "$480,000",
    mrr: "$14,200",
    growth: "8.4%",
    iconBg: "bg-indigo-600",
  },
  {
    id: "forma-studio",
    name: "Forma Studio",
    tag: "No-code",
    tagline: "White-label form builder for marketing agencies",
    askingPrice: "$920,000",
    mrr: "$31,800",
    growth: "4.2%",
    iconBg: "bg-purple-600",
  },
  {
    id: "mealcraft",
    name: "Mealcraft",
    tag: "Mobile app",
    tagline: "Meal-planning iOS app with 42K active users",
    askingPrice: "$210,000",
    mrr: "$7,900",
    growth: "11.3%",
    iconBg: "bg-orange-500",
  },
  {
    id: "tidepool-analytics",
    name: "Tidepool Analytics",
    tag: "SaaS",
    tagline: "Privacy-first, cookieless web analytics",
    askingPrice: "$720,000",
    mrr: "$24,300",
    growth: "7.2%",
    iconBg: "bg-teal-600",
  },
  {
    id: "rankpilot",
    name: "Rankpilot",
    tag: "Marketing",
    tagline: "Automated SEO content audits for publishers",
    askingPrice: "$340,000",
    mrr: "$11,600",
    growth: "5.5%",
    iconBg: "bg-amber-500",
  },
  {
    id: "hireloop",
    name: "Hireloop",
    tag: "Marketplace",
    tagline: "Niche job board for climate-tech companies",
    askingPrice: "$95,000",
    mrr: "$3,100",
    growth: "14.6%",
    iconBg: "bg-emerald-600",
  },
];

export const FAQ_ITEMS = [
  {
    question: "How much does it cost to list?",
    answer:
      "Listing is free. We charge a 4% success fee only when your sale closes, with a minimum of $1,500 and a cap of $40,000 per deal.",
  },
  {
    question: "How do you verify buyers?",
    answer:
      "Every buyer completes identity verification and connects a bank statement or brokerage account proving liquid funds before they can request your NDA or submit an offer.",
  },
  {
    question: "Will my competitors see my financials?",
    answer:
      "No. Public listings keep your startup name, domain, and sensitive metrics masked until you manually approve a verified buyer's NDA request.",
  },
  {
    question: "How does escrow work?",
    answer:
      "Once you accept an offer, the buyer wires funds to our licensed escrow partner. You transfer repositories, domains, and Stripe accounts, and funds release immediately upon buyer confirmation.",
  },
  {
    question: "What kinds of startups sell on Exitly?",
    answer:
      "Profitable B2B SaaS, micro-SaaS, mobile apps, developer tools, content sites, and niche marketplaces with $1,000+ in verified monthly recurring revenue.",
  },
];