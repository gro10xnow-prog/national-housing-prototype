export interface NewsNoticeItem {
  id: string;
  category: "Regulatory" | "AGM & Dividend" | "Product" | "CSR" | "General";
  categoryBn?: string;
  title: string;
  titleBn?: string;
  date: string;
  dateBn?: string;
  summary: string;
  summaryBn?: string;
  fileUrl?: string;
  fileSize?: string;
  pinned?: boolean;
}

export const newsNoticesData: NewsNoticeItem[] = [
  {
    id: "notice-1",
    category: "AGM & Dividend",
    categoryBn: "এজিএম ও লভ্যাংশ",
    title: "Notice of the 27th Annual General Meeting (AGM) of National Housing Finance PLC",
    titleBn: "ন্যাশনাল হাউজিং ফাইন্যান্স পিএলসি-এর ২৭তম বার্ষিক সাধারণ সভার (এজিএম) বিজ্ঞপ্তি",
    date: "March 15, 2026",
    dateBn: "১৫ মার্চ ২০২৬",
    summary:
      "The 27th Annual General Meeting of the shareholders of National Housing Finance PLC will be held virtually using a digital platform on Thursday, April 30, 2026 at 11:00 AM.",
    summaryBn:
      "ন্যাশনাল হাউজিং ফাইন্যান্স পিএলসি-এর সম্মানিত শেয়ারহোল্ডারগণের ২৭তম বার্ষিক সাধারণ সভা আগামী ৩০ এপ্রিল ২০২৬, বৃহস্পতিবার সকাল ১১:০০ ঘটিকায় ডিজিটাল প্ল্যাটফর্মের মাধ্যমে ভার্চুয়ালি অনুষ্ঠিত হবে।",
    fileUrl: "https://www.nationalhousingbd.com/financial-report",
    fileSize: "420 KB",
    pinned: true,
  },
  {
    id: "notice-2",
    category: "AGM & Dividend",
    categoryBn: "এজিএম ও লভ্যাংশ",
    title: "Recommendation of 10.00% Cash Dividend for the Financial Year Ended December 31, 2025",
    titleBn: "৩১ ডিসেম্বর ২০২৫ সমাপ্ত অর্থবছরের জন্য ১০.০০% নগদ লভ্যাংশ সুপারিশ",
    date: "March 10, 2026",
    dateBn: "১০ মার্চ ২০২৬",
    summary:
      "The Board of Directors of National Housing Finance PLC has recommended a 10.00% Cash Dividend for the financial year ended December 31, 2025, subject to approval at the 27th AGM.",
    summaryBn:
      "ন্যাশনাল হাউজিং ফাইন্যান্স পিএলসি-এর পরিচালনা পর্ষদ ৩১ ডিসেম্বর ২০২৫ সমাপ্ত অর্থবছরের জন্য ১০.০০% নগদ লভ্যাংশ প্রদানের সুপারিশ করেছে, যা ২৭তম এজিএম-এ অনুমোদন সাপেক্ষে কার্যকর হবে।",
    fileUrl: "https://www.nationalhousingbd.com/financial-report",
    fileSize: "280 KB",
    pinned: true,
  },
  {
    id: "notice-3",
    category: "Regulatory",
    categoryBn: "নিয়ন্ত্রক সংস্থা",
    title: "Credit Rating Surveillance Result: Long Term 'A+' and Short Term 'ST-2' with Stable Outlook",
    titleBn: "ক্রেডিট রেটিং সার্ভিল্যান্স ফলাফল: দীর্ঘমেয়াদি 'A+' এবং স্বল্পমেয়াদি 'ST-2' (স্থিতিশীল)",
    date: "February 22, 2026",
    dateBn: "২২ ফেব্রুয়ারি ২০২৬",
    summary:
      "Credit Rating Agency of Bangladesh Ltd. (CRAB) has reaffirmed the credit rating of National Housing Finance PLC as 'A+' in the long term and 'ST-2' in the short term based on audited financial statements.",
    summaryBn:
      "ক্রেডিট রেটিং এজেন্সি অব বাংলাদেশ লিমিটেড (CRAB) নিরীক্ষিত আর্থিক বিবরণীর ভিত্তিতে ন্যাশনাল হাউজিং ফাইন্যান্স পিএলসি-এর দীর্ঘমেয়াদি রেটিং 'A+' এবং স্বল্পমেয়াদি রেটিং 'ST-2' পুনর্নিশ্চিত করেছে।",
    fileUrl: "https://www.nationalhousingbd.com/financial-report",
    fileSize: "310 KB",
  },
  {
    id: "notice-4",
    category: "Product",
    categoryBn: "পণ্য ও সেবা",
    title: "Enhanced Margin & Extended Tenure for Flat Purchase Loan in Regional Hubs",
    titleBn: "আঞ্চলিক শাখাসমূহে ফ্ল্যাট ক্রয় ঋণে বর্ধিত মার্জিন ও দীর্ঘমেয়াদী সুবিধা",
    date: "January 18, 2026",
    dateBn: "১৮ জানুয়ারি ২০২৬",
    summary:
      "NHFIL announces enhanced loan-to-value limits up to 70% and fast-track appraisal for apartment purchases in Chattogram, Bogura, Rangpur, and Rajshahi divisional metropolitan areas.",
    summaryBn:
      "চট্টগ্রাম, বগুড়া, রংপুর ও রাজশাহী বিভাগীয় শহরে ফ্ল্যাট ক্রয়ের ক্ষেত্রে ৭০% পর্যন্ত এলটিভি সীমা এবং দ্রুত ঋণ মূল্যায়ন সুবিধা ঘোষণা করেছে এনএইচএফআইএল।",
  },
  {
    id: "notice-5",
    category: "CSR",
    categoryBn: "সিএসআর",
    title: "Distribution of Warm Clothing & Blankets among Underprivileged Families in Northern Bangladesh",
    titleBn: "উত্তরাঞ্চলের শীতার্ত ও দুস্থ পরিবারের মাঝে শীতবস্ত্র ও কম্বল বিতরণ",
    date: "January 05, 2026",
    dateBn: "০৫ জানুয়ারি ২০২৬",
    summary:
      "As part of its ongoing Corporate Social Responsibility (CSR) initiatives, National Housing Finance PLC distributed over 2,500 blankets to cold-stricken families through its Rangpur and Bogura branch teams.",
    summaryBn:
      "সামাজিক দায়বদ্ধতা (সিএসআর) কার্যক্রমের অংশ হিসেবে ন্যাশনাল হাউজিং ফাইন্যান্স পিএলসি রংপুর ও বগুড়া শাখার মাধ্যমে ২,৫০০-এর বেশি শীতার্ত পরিবারের মাঝে কম্বল বিতরণ করেছে।",
  },
  {
    id: "notice-6",
    category: "Regulatory",
    categoryBn: "নিয়ন্ত্রক সংস্থা",
    title: "Un-Audited Financial Statements for the Third Quarter (Q3) Ended September 30, 2025",
    titleBn: "৩০ সেপ্টেম্বর ২০২৫ সমাপ্ত তৃতীয় প্রান্তিকের (Q3) অনিরীক্ষিত আর্থিক বিবরণী",
    date: "November 12, 2025",
    dateBn: "১২ নভেম্বর ২০২৫",
    summary:
      "EPS was BDT 0.42 for July-September 2025 as against BDT 0.38 for the corresponding period of the previous year. Net Operating Cash Flow per Share (NOCFPS) stood at BDT 2.15.",
    summaryBn:
      "জুলাই–সেপ্টেম্বর ২০২৫ প্রান্তিকে শেয়ার প্রতি আয় (EPS) ছিল ০.৪২ টাকা, যা পূর্ববর্তী বছরের একই সময়ে ছিল ০.৩৮ টাকা। শেয়ার প্রতি নিট পরিচালন নগদ প্রবাহ (NOCFPS) ছিল ২.১৫ টাকা।",
    fileUrl: "https://www.nationalhousingbd.com/financial-report",
    fileSize: "650 KB",
  },
];
