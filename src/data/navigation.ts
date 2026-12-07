export interface NavItem {
  label: string;
  labelBn?: string;
  href: string;
  badge?: string;
  badgeBn?: string;
  description?: string;
  children?: {
    heading: string;
    headingBn?: string;
    items: {
      label: string;
      labelBn?: string;
      href: string;
      description?: string;
      descriptionBn?: string;
      badge?: string;
      badgeBn?: string;
    }[];
  }[];
}

export const navigationData: NavItem[] = [
  {
    label: "Products",
    labelBn: "পণ্য ও সেবা",
    href: "/loans",
    children: [
      {
        heading: "Home & Commercial Loans",
        headingBn: "গৃহঋণ ও বাণিজ্যিক অর্থায়ন",
        items: [
          {
            label: "All 17 Loan Products",
            labelBn: "সকল ১৭টি ঋণ সুবিধা",
            href: "/loans",
            description: "Complete mortgage, commercial & SME financing catalog",
            descriptionBn: "সম্পূর্ণ গৃহঋণ, বাণিজ্যিক ও এসএমই অর্থায়ন তালিকা",
          },
          {
            label: "Flat Purchase Loan",
            labelBn: "ফ্ল্যাট ক্রয় ঋণ",
            href: "/loans/5",
            description: "Up to 70% apartment financing across cities",
            descriptionBn: "শহরজুড়ে ফ্ল্যাট ক্রয়ে ৭০% পর্যন্ত অর্থায়ন",
          },
          {
            label: "Self Construction Loan",
            labelBn: "স্ব-নির্মাণ ঋণ",
            href: "/loans/11",
            description: "Build on your freehold land with phased disbursement",
            descriptionBn: "নিজস্ব জমিতে ধাপে ধাপে অর্থ ছাড়ে বাড়ি নির্মাণ",
          },
          {
            label: "NRB Home Financing",
            labelBn: "প্রবাসী (NRB) গৃহঋণ",
            href: "/loans/13",
            description: "Dedicated mortgages for expatriates",
            descriptionBn: "প্রবাসী বাংলাদেশীদের জন্য বিশেষ গৃহঋণ সুবিধা",
            badge: "Global",
            badgeBn: "প্রবাসী",
          },
          {
            label: "SONIRVOR & SME Finance",
            labelBn: "স্বনির্ভর ও এসএমই ঋণ",
            href: "/loans/21",
            description: "Working capital, 7% NARI & industrial lease",
            descriptionBn: "চলতি মূলধন, ৭% নারী উদ্যোক্তা ঋণ ও লিজ ফাইন্যান্স",
          },
        ],
      },
      {
        heading: "Deposit & Wealth Schemes",
        headingBn: "আমানত ও সঞ্চয় স্কিম",
        items: [
          {
            label: "All 10 Deposit Schemes",
            labelBn: "সকল ১০টি আমানত স্কিম",
            href: "/deposits",
            description: "High-yield savings & term investment portfolio",
            descriptionBn: "উচ্চ-মুনাফার সঞ্চয় ও মেয়াদী আমানত পোর্টফোলিও",
          },
          {
            label: "National Housing Kotipoti",
            labelBn: "ন্যাশনাল হাউজিং কোটিপতি স্কিম",
            href: "/deposits/10",
            description: "Reach BDT 1 Crore through monthly savings",
            descriptionBn: "মাসিক সঞ্চয়ের মাধ্যমে ১ কোটি টাকার লক্ষ্য অর্জন",
            badge: "Popular",
            badgeBn: "জনপ্রিয়",
          },
          {
            label: "Millionaire Scheme",
            labelBn: "মিলিয়নেয়ার স্কিম",
            href: "/deposits/9",
            description: "Build BDT 10 Lakhs+ with flexible tenures",
            descriptionBn: "সহজ মেয়াদে ১০ লক্ষ+ টাকার সঞ্চয় তহবিল",
          },
          {
            label: "Term Deposit (TDR)",
            labelBn: "মেয়াদী আমানত (টিডিআর)",
            href: "/deposits/6",
            description: "Fixed deposit capital protection (3–36 mos)",
            descriptionBn: "সুরক্ষিত মূলধন ও উচ্চ মুনাফা (৩–৩৬ মাস)",
          },
          {
            label: "Schedule of Rates",
            labelBn: "মুনাফা ও সুদের হারের তালিকা",
            href: "/interest-rates",
            description: "Official published interest & profit rates",
            descriptionBn: "বাংলাদেশ ব্যাংক নীতিমালা অনুযায়ী প্রকাশিত রেট",
            badge: "Rates",
            badgeBn: "রেট",
          },
        ],
      },
    ],
  },
  {
    label: "Islamic Wing",
    labelBn: "ইসলামিক উইং",
    href: "/islamic",
    badge: "Shariah",
    badgeBn: "শরীয়াহ",
    children: [
      {
        heading: "Islamic Mudaraba Deposits",
        headingBn: "মুদারাবা ইসলামিক আমানত",
        items: [
          {
            label: "Islamic Wing Overview",
            labelBn: "ইসলামিক উইং পরিচিতি",
            href: "/islamic",
            description: "100% Riba-free Shariah-supervised banking",
            descriptionBn: "শতভাগ সুদমুক্ত ও শরীয়াহ তত্ত্বাবধানে পরিচালিত",
          },
          {
            label: "Mudaraba Term Deposit (MTDR)",
            labelBn: "মুদারাবা মেয়াদী আমানত (এমটিডিআর)",
            href: "/islamic#deposits",
            description: "Halal profit-sharing fixed deposit receipts",
            descriptionBn: "হালাল মুনাফা-বণ্টনভিত্তিক মেয়াদী আমানত",
          },
          {
            label: "Mudaraba Kotipoti & MMSS",
            labelBn: "মুদারাবা কোটিপতি ও মাসিক সঞ্চয়",
            href: "/islamic#deposits",
            description: "Shariah-compliant wealth & monthly savings",
            descriptionBn: "শরীয়াহসম্মত সম্পদ গঠন ও মাসিক সঞ্চয়",
          },
          {
            label: "Mudaraba Hajj Scheme",
            labelBn: "মুদারাবা হজ্ব ডিপোজিট স্কিম",
            href: "/islamic#deposits",
            description: "Dedicated savings for Holy Hajj pilgrimage",
            descriptionBn: "পবিত্র হজ্ব পালনের জন্য বিশেষ হালাল সঞ্চয়",
            badge: "Hajj",
            badgeBn: "হজ্ব",
          },
        ],
      },
      {
        heading: "Islamic Financing (HPSM)",
        headingBn: "ইসলামিক অর্থায়ন (এইচপিএসএম)",
        items: [
          {
            label: "HPSM Apartment Purchase",
            labelBn: "এইচপিএসএম ফ্ল্যাট ও বাড়ি ক্রয়",
            href: "/islamic#financing",
            description: "Co-own and acquire your home through Ijara",
            descriptionBn: "শিরকাতুল মিলক ও ইজারার মাধ্যমে ফ্ল্যাট মালিকানা",
          },
          {
            label: "HPSM Self Construction",
            labelBn: "এইচপিএসএম বাড়ি নির্মাণ",
            href: "/islamic#financing",
            description: "Shariah-certified building & renovation",
            descriptionBn: "শরীয়াহ অনুমোদিত বাড়ি নির্মাণ ও সংস্কার",
          },
          {
            label: "HPSM Commercial & Machinery",
            labelBn: "এইচপিএসএম বাণিজ্যিক ও যন্ত্রপাতি",
            href: "/islamic#financing",
            description: "Procure factory equipment & office spaces",
            descriptionBn: "শিল্প যন্ত্রপাতি ও বাণিজ্যিক স্পেস ক্রয়",
          },
          {
            label: "Shariah Supervisory Committee",
            labelBn: "শরীয়াহ সুপারভাইজরি কমিটি",
            href: "/islamic#shariah",
            description: "Renowned Islamic scholars overseeing all products",
            descriptionBn: "প্রখ্যাত ইসলামী স্কলারদের তত্ত্বাবধানে পরিচালিত",
          },
        ],
      },
    ],
  },
  {
    label: "Tools",
    labelBn: "টুলস ও ক্যালকুলেটর",
    href: "/calculator",
    children: [
      {
        heading: "Self-Service Banking Tools",
        headingBn: "সেলফ-সার্ভিস ব্যাংকিং টুলস",
        items: [
          {
            label: "EMI & Amortization Calculator",
            labelBn: "ইএমআই ও অ্যামর্টাইজেশন ক্যালকুলেটর",
            href: "/calculator",
            description: "Forecast monthly EMI, interest & printable quote",
            descriptionBn: "মাসিক কিস্তি, মোট মুনাফা ও প্রিন্টযোগ্য কোটেশন",
            badge: "Quote",
            badgeBn: "হিসাব",
          },
          {
            label: "Interactive Loan Pre-Qualifier",
            labelBn: "লোন প্রি-কোয়ালিফায়ার ও আবেদন",
            href: "/apply",
            description: "Instant LTV/DBR pre-qualification & online application",
            descriptionBn: "তাৎক্ষণিক ঋণ যোগ্যতা যাচাই ও অনলাইন আবেদন",
            badge: "Fast",
            badgeBn: "দ্রুত",
          },
          {
            label: "Product Comparison Matrix",
            labelBn: "পণ্য তুলনা ম্যাট্রিক্স",
            href: "/compare",
            description: "Side-by-side spec comparison for loans & deposits",
            descriptionBn: "ঋণ ও আমানত পণ্যের পাশাপাশি তুলনা",
          },
          {
            label: "Track Application Status",
            labelBn: "আবেদনের স্থিতি ট্র্যাকিং",
            href: "/track-application",
            description: "Real-time 5-stage underwriting progress tracker",
            descriptionBn: "৫-ধাপের আবেদন অগ্রগতি সরাসরি দেখুন",
            badge: "Tracker",
            badgeBn: "ট্র্যাকার",
          },
          {
            label: "Forms & Downloads Center",
            labelBn: "ফরম ও ডাউনলোড কেন্দ্র",
            href: "/downloads",
            description: "Application packs & schedules of charges",
            descriptionBn: "আবেদন ফরম ও চার্জ তালিকা ডাউনলোড করুন",
          },
        ],
      },
    ],
  },
  {
    label: "Governance",
    labelBn: "সুশাসন ও তথ্য",
    href: "/company-profile",
    children: [
      {
        heading: "Corporate & Board",
        headingBn: "কর্পোরেট ও পরিচালনা পর্ষদ",
        items: [
          {
            label: "Company Profile",
            labelBn: "প্রতিষ্ঠানের পরিচিতি",
            href: "/company-profile",
            description: "25+ years of housing finance heritage",
            descriptionBn: "২৫+ বছরের আবাসন অর্থায়ন ঐতিহ্য",
          },
          {
            label: "Mission, Vision & Values",
            labelBn: "লক্ষ্য, উদ্দেশ্য ও মূল্যবোধ",
            href: "/mission-vision",
            description: "Guiding principles & institutional purpose",
            descriptionBn: "প্রাতিষ্ঠানিক নীতিমালা ও উদ্দেশ্য",
          },
          {
            label: "Board of Directors",
            labelBn: "পরিচালনা পর্ষদ",
            href: "/board-of-directors",
            description: "Distinguished leadership & committee structure",
            descriptionBn: "সম্মানিত পরিচালনা পর্ষদ ও কমিটি",
          },
          {
            label: "Investor Relations",
            labelBn: "বিনিয়োগকারী সম্পর্ক",
            href: "/investor-relations",
            description: "Annual reports, quarterly PSI & shareholding",
            descriptionBn: "বার্ষিক প্রতিবেদন ও শেয়ারহোল্ডিং তথ্য",
          },
          {
            label: "Official Notice Board",
            labelBn: "অফিসিয়াল নোটিশ বোর্ড",
            href: "/notice-board",
            description: "AGM notices, dividends & regulatory circulars",
            descriptionBn: "এজিএম বিজ্ঞপ্তি, লভ্যাংশ ও নিয়ন্ত্রক সার্কুলার",
            badge: "Notices",
            badgeBn: "বিজ্ঞপ্তি",
          },
        ],
      },
      {
        heading: "Compliance & Policies",
        headingBn: "কমপ্লায়েন্স ও নীতিমালা",
        items: [
          {
            label: "Citizen's Charter",
            labelBn: "সিটিজেন চার্টার",
            href: "/citizen-charter",
            description: "Bangladesh Bank standard turnaround SLAs",
            descriptionBn: "বাংলাদেশ ব্যাংক নির্ধারিত সেবা প্রদানের সময়সীমা",
            badge: "Mandatory",
            badgeBn: "বাধ্যতামূলক",
          },
          {
            label: "AML & CFT Framework",
            labelBn: "এএমএল ও সিএফটি নীতিমালা",
            href: "/aml-policy",
            description: "Statutory anti-money laundering compliance",
            descriptionBn: "মানি লন্ডারিং প্রতিরোধ ও কমপ্লায়েন্স",
          },
          {
            label: "CSR Initiatives",
            labelBn: "সামাজিক দায়বদ্ধতা (CSR)",
            href: "/csr",
            description: "Healthcare, education & community impact",
            descriptionBn: "স্বাস্থ্য, শিক্ষা ও মানবিক কার্যক্রম",
          },
          {
            label: "Careers at NHFIL",
            labelBn: "ক্যারিয়ার সুযোগ",
            href: "/career",
            description: "Workplace culture & active vacancies",
            descriptionBn: "কর্মপরিবেশ ও চলমান নিয়োগ বিজ্ঞপ্তি",
          },
          {
            label: "FAQ & Contact Desk",
            labelBn: "প্রশ্নোত্তর ও যোগাযোগ",
            href: "/faq",
            description: "Quick answers & branch support",
            descriptionBn: "সাধারণ প্রশ্নোত্তর ও শাখা সহায়তা",
          },
        ],
      },
    ],
  },
  {
    label: "Branches",
    labelBn: "শাখা নেটওয়ার্ক",
    href: "/location",
  },
];
