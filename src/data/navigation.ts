export interface NavItem {
  label: string;
  href: string;
  badge?: string;
  description?: string;
  children?: {
    heading: string;
    items: {
      label: string;
      href: string;
      description?: string;
      badge?: string;
    }[];
  }[];
}

export const navigationData: NavItem[] = [
  {
    label: "Products",
    href: "/loans",
    children: [
      {
        heading: "Home & Commercial Loans",
        items: [
          { label: "All 17 Loan Products", href: "/loans", description: "Complete mortgage, commercial & SME financing catalog" },
          { label: "Flat Purchase Loan", href: "/loans/5", description: "Up to 70% apartment financing across cities" },
          { label: "Self Construction Loan", href: "/loans/11", description: "Build on your freehold land with phased disbursement" },
          { label: "NRB Home Financing", href: "/loans/13", description: "Dedicated mortgages for expatriates", badge: "Global" },
          { label: "SONIRVOR & SME Finance", href: "/loans/21", description: "Working capital, 7% NARI & industrial lease" },
        ],
      },
      {
        heading: "Deposit & Wealth Schemes",
        items: [
          { label: "All 10 Deposit Schemes", href: "/deposits", description: "High-yield savings & term investment portfolio" },
          { label: "National Housing Kotipoti", href: "/deposits/10", description: "Reach BDT 1 Crore through monthly savings", badge: "Popular" },
          { label: "Millionaire Scheme", href: "/deposits/9", description: "Build BDT 10 Lakhs+ with flexible tenures" },
          { label: "Term Deposit (TDR)", href: "/deposits/6", description: "Fixed deposit capital protection (3–36 mos)" },
          { label: "Schedule of Rates", href: "/interest-rates", description: "Official published interest & profit rates", badge: "Rates" },
        ],
      },
    ],
  },
  {
    label: "Islamic Wing",
    href: "/islamic",
    badge: "Shariah",
    children: [
      {
        heading: "Islamic Mudaraba Deposits",
        items: [
          { label: "Islamic Wing Overview", href: "/islamic", description: "100% Riba-free Shariah-supervised banking" },
          { label: "Mudaraba Term Deposit (MTDR)", href: "/islamic#deposits", description: "Halal profit-sharing fixed deposit receipts" },
          { label: "Mudaraba Kotipoti & MMSS", href: "/islamic#deposits", description: "Shariah-compliant wealth & monthly savings" },
          { label: "Mudaraba Hajj Scheme", href: "/islamic#deposits", description: "Dedicated savings for Holy Hajj pilgrimage", badge: "Hajj" },
        ],
      },
      {
        heading: "Islamic Financing (HPSM)",
        items: [
          { label: "HPSM Apartment Purchase", href: "/islamic#financing", description: "Co-own and acquire your home through Ijara" },
          { label: "HPSM Self Construction", href: "/islamic#financing", description: "Shariah-certified building & renovation" },
          { label: "HPSM Commercial & Machinery", href: "/islamic#financing", description: "Procure factory equipment & office spaces" },
          { label: "Shariah Supervisory Committee", href: "/islamic#shariah", description: "Renowned Islamic scholars overseeing all products" },
        ],
      },
    ],
  },
  {
    label: "Tools",
    href: "/calculator",
    children: [
      {
        heading: "Self-Service Banking Tools",
        items: [
          { label: "EMI & Amortization Calculator", href: "/calculator", description: "Forecast monthly EMI, interest & printable quote", badge: "Quote" },
          { label: "AI Loan Concierge & Apply", href: "/apply", description: "Instant LTV/DBR pre-qualification & online application", badge: "AI" },
          { label: "Product Comparison Matrix", href: "/compare", description: "Side-by-side spec comparison for loans & deposits" },
          { label: "Track Application Status", href: "/track-application", description: "Real-time 5-stage underwriting progress tracker", badge: "Tracker" },
          { label: "Forms & Downloads Center", href: "/downloads", description: "Application packs & schedules of charges" },
        ],
      },
    ],
  },
  {
    label: "Governance",
    href: "/company-profile",
    children: [
      {
        heading: "Corporate & Board",
        items: [
          { label: "Company Profile", href: "/company-profile", description: "25+ years of housing finance heritage" },
          { label: "Mission, Vision & Values", href: "/mission-vision", description: "Guiding principles & institutional purpose" },
          { label: "Board of Directors", href: "/board-of-directors", description: "Distinguished leadership & committee structure" },
          { label: "Investor Relations", href: "/investor-relations", description: "Annual reports, quarterly PSI & shareholding" },
          { label: "Official Notice Board", href: "/notice-board", description: "AGM notices, dividends & regulatory circulars", badge: "Notices" },
        ],
      },
      {
        heading: "Compliance & Policies",
        items: [
          { label: "Citizen's Charter", href: "/citizen-charter", description: "Bangladesh Bank standard turnaround SLAs", badge: "Mandatory" },
          { label: "AML & CFT Framework", href: "/aml-policy", description: "Statutory anti-money laundering compliance" },
          { label: "CSR Initiatives", href: "/csr", description: "Healthcare, education & community impact" },
          { label: "Careers at NHFIL", href: "/career", description: "Workplace culture & active vacancies" },
          { label: "FAQ & Contact Desk", href: "/faq", description: "Quick answers & branch support" },
        ],
      },
    ],
  },
  {
    label: "Branches",
    href: "/location",
  },
];
