export interface FaqItem {
  id: string;
  category: "home-loans" | "sme-finance" | "deposits" | "islamic" | "general";
  categoryLabel: string;
  categoryLabelBn?: string;
  question: string;
  questionBn?: string;
  answer: string;
  answerBn?: string;
}

export const faqsData: FaqItem[] = [
  // Home Loans
  {
    id: "hl-1",
    category: "home-loans",
    categoryLabel: "Home Mortgage Loans",
    categoryLabelBn: "গৃহঋণ",
    question: "What is the maximum loan amount and tenure for a Flat Purchase Loan?",
    questionBn: "ফ্ল্যাট ক্রয় ঋণের সর্বোচ্চ পরিমাণ ও মেয়াদ কত?",
    answer:
      "National Housing Finance PLC finances up to 70% of the total property value (flat plus registration cost) up to a maximum of BDT 25 Million (2.50 Crore). The maximum repayment tenure is up to 20 years, provided the applicant's age does not exceed 60-65 years at maturity.",
    answerBn:
      "ন্যাশনাল হাউজিং ফাইন্যান্স পিএলসি মোট সম্পত্তির মূল্যের (ফ্ল্যাট ও রেজিস্ট্রেশন খরচসহ) সর্বোচ্চ ৭০% পর্যন্ত অর্থাৎ সর্বোচ্চ ২ কোটি ৫০ লক্ষ টাকা পর্যন্ত অর্থায়ন করে। পরিশোধের সর্বোচ্চ মেয়াদ ২০ বছর, তবে মেয়াদপূর্তিতে আবেদনকারীর বয়স ৬০–৬৫ বছরের মধ্যে হতে হবে।",
  },
  {
    id: "hl-2",
    category: "home-loans",
    categoryLabel: "Home Mortgage Loans",
    categoryLabelBn: "গৃহঋণ",
    question: "Can Non-Resident Bangladeshis (NRBs) apply for a housing loan?",
    questionBn: "প্রবাসী বাংলাদেশিরা (এনআরবি) কি গৃহঋণের জন্য আবেদন করতে পারবেন?",
    answer:
      "Yes! NHFIL has a dedicated NRB Home Financing program tailored for Bangladeshi expatriates working abroad. Applications can be initiated online and executed through an authorized local Power of Attorney (spouse, parent, or sibling) with authenticated Embassy paperwork.",
    answerBn:
      "হ্যাঁ! প্রবাসী বাংলাদেশিদের জন্য এনএইচএফআইএল-এর বিশেষ এনআরবি হোম ফাইন্যান্সিং প্রোগ্রাম রয়েছে। অনলাইনে আবেদন শুরু করে দূতাবাস কর্তৃক সত্যায়িত কাগজপত্রসহ অনুমোদিত স্থানীয় পাওয়ার অব অ্যাটর্নির (স্বামী/স্ত্রী, পিতা-মাতা বা ভাই-বোন) মাধ্যমে ঋণ গ্রহণ করা যায়।",
  },
  {
    id: "hl-3",
    category: "home-loans",
    categoryLabel: "Home Mortgage Loans",
    categoryLabelBn: "গৃহঋণ",
    question: "Are early settlement or partial prepayments allowed?",
    questionBn: "মেয়াদপূর্তির আগে পূর্ণ বা আংশিক ঋণ পরিশোধ কি অনুমোদিত?",
    answer:
      "Yes, early settlements and partial capital lump-sum payments are permitted after the initial lock-in period in accordance with Bangladesh Bank NBFI regulations. Prepayment reduces your principal and either lowers your monthly EMI or shortens your overall tenure.",
    answerBn:
      "হ্যাঁ, বাংলাদেশ ব্যাংকের এনবিএফআই নীতিমালা অনুযায়ী প্রাথমিক লক-ইন সময়সীমা শেষে পূর্ণ বা আংশিক মূলধন অগ্রিম পরিশোধ অনুমোদিত। অগ্রিম পরিশোধ আপনার আসল কমিয়ে মাসিক ইএমআই হ্রাস করে অথবা ঋণের মেয়াদ কমিয়ে দেয়।",
  },

  // SME Finance
  {
    id: "sme-1",
    category: "sme-finance",
    categoryLabel: "SME & Commercial Finance",
    categoryLabelBn: "এসএমই ও বাণিজ্যিক অর্থায়ন",
    question: "What is the SONIRVOR NARI scheme for women entrepreneurs?",
    questionBn: "নারী উদ্যোক্তাদের জন্য স্বনির্ভর নারী (SONIRVOR NARI) স্কিম কী?",
    answer:
      "SONIRVOR NARI is a dedicated refinancing program supported by Bangladesh Bank offering concessional interest rates (as low as 7.00% APR) and simplified collateral terms for female-owned small and medium business enterprises.",
    answerBn:
      "স্বনির্ভর নারী হলো বাংলাদেশ ব্যাংক সমর্থিত একটি বিশেষ পুনঃঅর্থায়ন কর্মসূচি, যা নারী-মালিকানাধীন ক্ষুদ্র ও মাঝারি শিল্প উদ্যোক্তাদের জন্য স্বল্প সুদের হার (সর্বনিম্ন ৭.০০% পর্যন্ত) এবং সহজ জামানত শর্তে ঋণ প্রদান করে।",
  },
  {
    id: "sme-2",
    category: "sme-finance",
    categoryLabel: "SME & Commercial Finance",
    categoryLabelBn: "এসএমই ও বাণিজ্যিক অর্থায়ন",
    question: "What items can be financed under Lease Financing?",
    questionBn: "লিজ ফাইন্যান্সিং-এর আওতায় কী কী সরঞ্জাম অর্থায়ন করা যায়?",
    answer:
      "We finance commercial capital machinery, industrial generators, medical diagnostic equipment, and commercial transport fleets with repayment tenures ranging from 2 to 5 years.",
    answerBn:
      "বাণিজ্যিক মূলধনী যন্ত্রপাতি, শিল্প জেনারেটর, মেডিকেল ডায়াগনস্টিক সরঞ্জাম এবং বাণিজ্যিক পরিবহন বহর ২ থেকে ৫ বছর মেয়াদে পরিশোধযোগ্য লিজ ফাইন্যান্সিং-এর আওতায় অর্থায়ন করা হয়।",
  },

  // Deposits
  {
    id: "dep-1",
    category: "deposits",
    categoryLabel: "Deposit & Scheme Savings",
    categoryLabelBn: "আমানত ও সঞ্চয় স্কিম",
    question: "How does the National Housing Kotipoti Scheme work?",
    questionBn: "ন্যাশনাল হাউজিং কোটিপতি স্কিম কীভাবে কাজ করে?",
    answer:
      "The Kotipoti Scheme allows you to accumulate a guaranteed milestone corpus of BDT 1.00 Crore (10 Million). You select a comfortable monthly installment (e.g., BDT 15,000 to 80,000 depending on tenure from 5 to 20 years), and our compounding returns build up to the target amount at maturity.",
    answerBn:
      "কোটিপতি স্কিমের মাধ্যমে আপনি মেয়াদপূর্তিতে নিশ্চিত ১ কোটি টাকার তহবিল গড়ে তুলতে পারেন। ৫ থেকে ২০ বছর মেয়াদের ভিত্তিতে সুবিধাজনক মাসিক কিস্তি নির্বাচন করলে চক্রবৃদ্ধি মুনাফাসহ মেয়াদ শেষে নির্ধারিত কোটি টাকা পরিপক্ব হয়।",
  },
  {
    id: "dep-2",
    category: "deposits",
    categoryLabel: "Deposit & Scheme Savings",
    categoryLabelBn: "আমানত ও সঞ্চয় স্কিম",
    question: "Can I take a loan against my deposit receipt (TDR)?",
    questionBn: "আমার মেয়াদী আমানত রসিদের (টিডিআর) বিপরীতে কি ঋণ নেওয়া যায়?",
    answer:
      "Yes. Depositors can avail an emergency loan/overdraft facility up to 90% of their accumulated deposit value without having to prematurely encash their scheme, ensuring interest yields continue to accrue.",
    answerBn:
      "হ্যাঁ। আমানতকারীরা মেয়াদপূর্তির আগে আমানত না ভেঙে জমাকৃত অর্থের সর্বোচ্চ ৯০% পর্যন্ত জরুরি ঋণ বা ওভারড্রাফট সুবিধা নিতে পারেন, ফলে আমানতের মুনাফা অব্যাহত থাকে।",
  },

  // Islamic
  {
    id: "isl-1",
    category: "islamic",
    categoryLabel: "Islamic Wing (Shariah-Compliant)",
    categoryLabelBn: "ইসলামিক উইং (শরীয়াহসম্মত)",
    question: "What is Hire Purchase Shirkatul Melk (HPSM)?",
    questionBn: "হায়ার পারচেজ শিরকাতুল মেলক (HPSM) কী?",
    answer:
      "HPSM is a co-ownership model approved by Islamic jurisprudence. NHFIL and the customer jointly purchase the property. The customer pays monthly rent (Ijara) for occupying the company's share while gradually purchasing the company's equity shares until full 100% ownership transfers to the client.",
    answerBn:
      "HPSM হলো ইসলামী শরীয়াহ অনুমোদিত একটি যৌথ মালিকানাভিত্তিক বিনিয়োগ পদ্ধতি। এনএইচএফআইএল এবং গ্রাহক যৌথভাবে সম্পত্তি ক্রয় করেন; গ্রাহক প্রতিষ্ঠানের অংশ ব্যবহারের জন্য মাসিক ভাড়া (ইজারা) পরিশোধের পাশাপাশি ধাপে ধাপে মূল শেয়ার কিনে শতভাগ মালিকানা অর্জন করেন।",
  },
  {
    id: "isl-2",
    category: "islamic",
    categoryLabel: "Islamic Wing (Shariah-Compliant)",
    categoryLabelBn: "ইসলামিক উইং (শরীয়াহসম্মত)",
    question: "Who oversees the Shariah compliance of the Islamic products?",
    questionBn: "ইসলামিক পণ্যসমূহের শরীয়াহ পরিপালন কারা তদারকি করেন?",
    answer:
      "All Islamic financing and Mudaraba deposit schemes are strictly scrutinized, approved, and supervised by an independent Shariah Supervisory Committee comprising renowned Islamic scholars, jurists, and Islamic banking experts.",
    answerBn:
      "সকল ইসলামিক বিনিয়োগ ও মুদারাবা আমানত স্কিম দেশের প্রখ্যাত ইসলামিক স্কলার, ফিকহবিদ ও ইসলামী ব্যাংকিং বিশেষজ্ঞদের সমন্বয়ে গঠিত একটি স্বাধীন শরীয়াহ সুপারভাইজরি কমিটি কর্তৃক নিরীক্ষিত, অনুমোদিত ও তদারকিকৃত।",
  },

  // General
  {
    id: "gen-1",
    category: "general",
    categoryLabel: "General & Account Services",
    categoryLabelBn: "সাধারণ ও হিসাব সেবা",
    question: "Is National Housing Finance PLC a licensed financial institution?",
    questionBn: "ন্যাশনাল হাউজিং ফাইন্যান্স পিএলসি কি একটি লাইসেন্সপ্রাপ্ত আর্থিক প্রতিষ্ঠান?",
    answer:
      "Yes, National Housing Finance PLC is a Non-Banking Financial Institution (NBFI) incorporated in August 1998, licensed by Bangladesh Bank under the Financial Institutions Act 1993, and listed on both the Dhaka Stock Exchange (DSE) and Chittagong Stock Exchange (CSE).",
    answerBn:
      "হ্যাঁ, ন্যাশনাল হাউজিং ফাইন্যান্স পিএলসি ১৯৯৮ সালের আগস্টে নিবন্ধিত এবং আর্থিক প্রতিষ্ঠান আইন ১৯৯৩-এর অধীনে বাংলাদেশ ব্যাংক কর্তৃক লাইসেন্সপ্রাপ্ত একটি ব্যাংক-বহির্ভূত আর্থিক প্রতিষ্ঠান (NBFI), যা ঢাকা (DSE) ও চট্টগ্রাম স্টক এক্সচেঞ্জে (CSE) তালিকাভুক্ত।",
  },
];
