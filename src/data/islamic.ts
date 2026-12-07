export interface IslamicProduct {
  id: string;
  category: "deposit" | "investment";
  categoryName: string;
  categoryNameBn: string;
  title: string;
  titleBn: string;
  arabicConcept: string;
  tagline: string;
  taglineBn: string;
  description: string;
  descriptionBn: string;
  features: string[];
  featuresBn: string[];
  profitSharingRatio: string;
  profitSharingRatioBn: string;
  tenure: string;
  tenureBn: string;
  shariahBasis: string;
  shariahBasisBn: string;
}

export const islamicProducts: IslamicProduct[] = [
  {
    id: "mudaraba-term-deposit",
    category: "deposit",
    categoryName: "Islamic Term Deposits",
    categoryNameBn: "ইসলামিক মেয়াদী আমানত",
    title: "Mudaraba Term Deposit Receipt (MTDR)",
    titleBn: "মুদারাবা মেয়াদী আমানত (এমটিডিআর)",
    arabicConcept: "Mudaraba (مضاربة)",
    tagline: "Shariah-compliant profit-sharing term deposits for ethical returns.",
    taglineBn: "শরীয়াহসম্মত মুনাফা-বণ্টনভিত্তিক মেয়াদী আমানত।",
    description:
      "Operated strictly under the Mudaraba partnership mode where the client acts as the 'Sahib-Al-Mal' (fund provider) and NHFIL acts as the 'Mudarib' (fund manager). Funds are exclusively deployed into halal investments, and earned profits are shared according to a pre-agreed Profit Sharing Ratio (PSR).",
    descriptionBn:
      "সম্পূর্ণ মুদারাবা অংশীদারিত্বের ভিত্তিতে পরিচালিত আমানত, যেখানে গ্রাহক 'সাহিব-আল-মাল' (পুঁজি প্রদানকারী) এবং এনএইচএফআইএল 'মুদারিব' (তহবিল ব্যবস্থাপক) হিসেবে কাজ করে। তহবিল কেবল হালাল খাতে বিনিয়োগ করা হয় এবং অর্জিত মুনাফা পূর্বনির্ধারিত অনুপাতে বণ্টন করা হয়।",
    features: [
      "Strictly interest-free (Riba-free) verified by Shariah Supervisory Committee",
      "Tenures available: 3, 6, 12, 24, and 36 months",
      "Competitive provisional weightage and profit rates",
      "Auto-renewal facility on Shariah-compliant terms",
    ],
    featuresBn: [
      "শরীয়াহ সুপারভাইজরি কমিটি কর্তৃক যাচাইকৃত শতভাগ সুদমুক্ত (রিবা-মুক্ত)",
      "মেয়াদ: ৩, ৬, ১২, ২৪ এবং ৩৬ মাস",
      "আকর্ষণীয় প্রাক্কলিত মুনাফার হার ও ওজন",
      "শরীয়াহসম্মত শর্তে স্বয়ংক্রিয় নবায়ন সুবিধা",
    ],
    profitSharingRatio: "Up to 85% to Depositor, 15% to Mudarib",
    profitSharingRatioBn: "সর্বোচ্চ ৮৫% আমানতকারী : ১৫% মুদারিব",
    tenure: "3 to 36 Months",
    tenureBn: "৩ থেকে ৩৬ মাস",
    shariahBasis: "Mudaraba Islamic Partnership Contract",
    shariahBasisBn: "মুদারাবা ইসলামী অংশীদারি চুক্তি",
  },
  {
    id: "mudaraba-kotipoti-scheme",
    category: "deposit",
    categoryName: "Islamic Scheme Deposits",
    categoryNameBn: "ইসলামিক সঞ্চয় স্কিম",
    title: "Mudaraba Probable Kotipoti Scheme",
    titleBn: "মুদারাবা সম্ভাব্য কোটিপতি স্কিম",
    arabicConcept: "Mudaraba (مضاربة)",
    tagline: "Achieve the BDT 1 Crore financial goal through ethical halal compounding.",
    taglineBn: "হালাল মুনাফার চক্রবৃদ্ধিতে ১ কোটি টাকার লক্ষ্য অর্জন করুন।",
    description:
      "An ethical path to building a BDT 1.00 Crore corpus via disciplined monthly Mudaraba deposits, free from conventional usury and invested solely in productive halal industries.",
    descriptionBn:
      "নিয়মিত মাসিক মুদারাবা কিস্তির মাধ্যমে সুদমুক্ত ও উৎপাদনশীল হালাল খাতে বিনিয়োগের ভিত্তিতে ১.০০ কোটি টাকার তহবিল গঠনের শরীয়াহসম্মত সঞ্চয় পরিকল্পনা।",
    features: [
      "Target corpus: BDT 1.00 Crore",
      "Tenures: 5 to 20 years",
      "Profit calculated monthly on daily product basis and credited semi-annually",
      "Shariah-approved investment deployment",
    ],
    featuresBn: [
      "লক্ষ্যমাত্রা: ১.০০ কোটি টাকা",
      "মেয়াদ: ৫ থেকে ২০ বছর",
      "দৈনিক স্থিতির ভিত্তিতে মাসিক মুনাফা হিসাব ও ষান্মাসিক প্রদান",
      "শরীয়াহ অনুমোদিত খাতে বিনিয়োগ",
    ],
    profitSharingRatio: "85:15 (Depositor : NHFIL)",
    profitSharingRatioBn: "৮৫:১৫ (আমানতকারী : এনএইচএফআইএল)",
    tenure: "5 to 20 Years",
    tenureBn: "৫ থেকে ২০ বছর",
    shariahBasis: "Mudaraba Muqayyada",
    shariahBasisBn: "মুদারাবা মুকাইয়্যাদাহ",
  },
  {
    id: "mudaraba-hajj-scheme",
    category: "deposit",
    categoryName: "Islamic Scheme Deposits",
    categoryNameBn: "ইসলামিক সঞ্চয় স্কিম",
    title: "Mudaraba Hajj Deposit Scheme",
    titleBn: "মুদারাবা হজ্ব ডিপোজিট স্কিম",
    arabicConcept: "Mudaraba (مضاربة)",
    tagline: "Systematically fulfill your sacred pilgrimage obligation with halal earnings.",
    taglineBn: "হালাল আয়ের মাধ্যমে পবিত্র হজ্ব ও ওমরাহ পালনের সুপরিকল্পিত সঞ্চয়।",
    description:
      "Designed to assist Muslims in planning and funding Holy Hajj and Umrah pilgrimages through regular monthly installments, safeguarding religious intentions with pure halal profit.",
    descriptionBn:
      "নিয়মিত মাসিক কিস্তিতে পবিত্র হজ্ব ও ওমরাহ পালনের ব্যয় নির্বাহের জন্য বিশেষভাবে প্রণীত শরীয়াহভিত্তিক সঞ্চয় স্কিম।",
    features: [
      "Tenures: 1 to 10 years matching your planned pilgrimage year",
      "Priority assistance with registered Hajj agencies upon maturity",
      "Zero account maintenance fees as an act of service",
    ],
    featuresBn: [
      "মেয়াদ: হজ্বের পরিকল্পনা অনুযায়ী ১ থেকে ১০ বছর",
      "মেয়াদপূর্তিতে নিবন্ধিত হজ্ব এজেন্সির সাথে অগ্রাধিকার সহায়তা",
      "কোনো হিসাব পরিচালনা ফি প্রযোজ্য নয়",
    ],
    profitSharingRatio: "85:15 (Depositor : NHFIL)",
    profitSharingRatioBn: "৮৫:১৫ (আমানতকারী : এনএইচএফআইএল)",
    tenure: "1 to 10 Years",
    tenureBn: "১ থেকে ১০ বছর",
    shariahBasis: "Mudaraba with specific ethical intent",
    shariahBasisBn: "মুদারাবা ভিত্তিক হজ্ব তহবিল",
  },
  {
    id: "mudaraba-monthly-saving",
    category: "deposit",
    categoryName: "Islamic Scheme Deposits",
    categoryNameBn: "ইসলামিক সঞ্চয় স্কিম",
    title: "Mudaraba Monthly Savings Scheme (MMSS)",
    titleBn: "মুদারাবা মাসিক সঞ্চয় স্কিম (এমএমএসএস)",
    arabicConcept: "Mudaraba (مضاربة)",
    tagline: "Monthly halal savings for family welfare and security.",
    taglineBn: "পরিবারের কল্যাণ ও নিরাপত্তার জন্য মাসিক হালাল সঞ্চয়।",
    description:
      "The Islamic alternative to conventional MSS. Save monthly installments in small denominations and earn halal profit distributions certified by our Shariah scholars.",
    descriptionBn:
      "প্রচলিত মাসিক সঞ্চয়ের শরীয়াহসম্মত বিকল্প। ছোট অঙ্কের মাসিক কিস্তিতে সঞ্চয় করে শরীয়াহ বোর্ড অনুমোদিত হালাল মুনাফা অর্জন করুন।",
    features: [
      "Installments from BDT 1,000 to BDT 50,000",
      "Tenures: 3, 5, 8, and 10 years",
      "Compounded monthly profit attribution",
    ],
    featuresBn: [
      "মাসিক কিস্তি ১,০০০ টাকা থেকে ৫০,০০০ টাকা",
      "মেয়াদ: ৩, ৫, ৮ ও ১০ বছর",
      "চক্রবৃদ্ধি হারে মাসিক মুনাফা হিসাব",
    ],
    profitSharingRatio: "80:20 (Depositor : NHFIL)",
    profitSharingRatioBn: "৮০:২০ (আমানতকারী : এনএইচএফআইএল)",
    tenure: "3 to 10 Years",
    tenureBn: "৩ থেকে ১০ বছর",
    shariahBasis: "Mudaraba Partnership",
    shariahBasisBn: "মুদারাবা অংশীদারি চুক্তি",
  },
  {
    id: "hpsm-home-investment",
    category: "investment",
    categoryName: "Islamic Home Financing",
    categoryNameBn: "ইসলামিক গৃহ অর্থায়ন",
    title: "HPSM - Apartment & Home Purchase",
    titleBn: "এইচপিএসএম - ফ্ল্যাট ও বাড়ি ক্রয় অর্থায়ন",
    arabicConcept: "Hire Purchase under Shirkatul Melk (HPSM)",
    tagline: "Co-own and buy your residential apartment through Islamic partnership.",
    taglineBn: "শিরকাতুল মিলক ও ইজারার মাধ্যমে ফ্ল্যাট বা বাড়ি মালিকানা অর্জন করুন।",
    description:
      "Under HPSM, NHFIL and the customer jointly purchase the property as partners (Shirkatul Melk). NHFIL rents its proportionate undivided share to the customer (Ijara), while the customer gradually purchases NHFIL's share in monthly units until full ownership is transferred.",
    descriptionBn:
      "এইচপিএসএম পদ্ধতিতে এনএইচএফআইএল ও গ্রাহক যৌথ অংশীদারিত্বে (শিরকাতুল মিলক) সম্পত্তি ক্রয় করেন। এনএইচএফআইএল তার অংশ গ্রাহককে ভাড়া (ইজারা) দেয় এবং গ্রাহক মাসিক কিস্তিতে ব্যাংকের অংশ কিনে পূর্ণ মালিকানা লাভ করেন।",
    features: [
      "Financing up to 70% of total property purchase price",
      "Tenure up to 20 years",
      "Completely Riba-free lease rental and equity buyout mechanism",
      "No hidden compounding interest or unfair penal levies",
    ],
    featuresBn: [
      "সম্পত্তির মূল্যের ৭০% পর্যন্ত অর্থায়ন সুবিধা",
      "সর্বোচ্চ ২০ বছর মেয়াদ",
      "সম্পূর্ণ সুদমুক্ত ভাড়া ও ইকুইটি ক্রয় কাঠামো",
      "কোনো গোপন চক্রবৃদ্ধি সুদ বা অন্যায় জরিমানা নেই",
    ],
    profitSharingRatio: "Fixed rental rate based on agreed valuation",
    profitSharingRatioBn: "সম্মত মূল্যায়নের ভিত্তিতে নির্ধারিত ভাড়া হার",
    tenure: "Up to 20 Years",
    tenureBn: "সর্বোচ্চ ২০ বছর",
    shariahBasis: "Shirkatul Melk (Co-ownership) & Ijara (Lease)",
    shariahBasisBn: "শিরকাতুল মিলক (যৌথ মালিকানা) ও ইজারা (ভাড়া)",
  },
  {
    id: "hpsm-self-construction",
    category: "investment",
    categoryName: "Islamic Home Financing",
    categoryNameBn: "ইসলামিক গৃহ অর্থায়ন",
    title: "HPSM - House Construction & Renovation",
    titleBn: "এইচপিএসএম - বাড়ি নির্মাণ ও সংস্কার অর্থায়ন",
    arabicConcept: "Hire Purchase under Shirkatul Melk & Istisna",
    tagline: "Construct your dream home on your land through halal Islamic financing.",
    taglineBn: "নিজস্ব জমিতে শরীয়াহসম্মত উপায়ে স্বপ্নের বাড়ি নির্মাণ করুন।",
    description:
      "Finance the construction or complete structural renovation of your residential property on your own freehold land in full harmony with Islamic jurisprudence.",
    descriptionBn:
      "ইসলামী শরীয়াহ নীতিমালা অনুযায়ী আপনার নিজস্ব জমিতে আধুনিক আবাসিক ভবন নির্মাণ বা সম্পূর্ণ সংস্কারের জন্য হালাল বিনিয়োগ সুবিধা।",
    features: [
      "Stage-wise disbursement matched with certified construction progress",
      "Tenure up to 20 years",
      "Transparent rental payments starting only after completion",
    ],
    featuresBn: [
      "নির্মাণ অগ্রগতির সাথে সামঞ্জস্য রেখে ধাপে ধাপে অর্থ ছাড়",
      "সর্বোচ্চ ২০ বছর মেয়াদ",
      "নির্মাণ সম্পন্ন হওয়ার পর স্বচ্ছ ভাড়া পরিশোধ শুরু",
    ],
    profitSharingRatio: "Rental determined upon valuation",
    profitSharingRatioBn: "মূল্যায়নের ভিত্তিতে নির্ধারিত ভাড়া",
    tenure: "Up to 20 Years",
    tenureBn: "সর্বোচ্চ ২০ বছর",
    shariahBasis: "Istisna followed by HPSM",
    shariahBasisBn: "ইসতিসনা ও এইচপিএসএম কাঠামো",
  },
  {
    id: "hpsm-commercial-investment",
    category: "investment",
    categoryName: "Islamic Commercial Financing",
    categoryNameBn: "ইসলামিক বাণিজ্যিক অর্থায়ন",
    title: "HPSM - Commercial Building & Machinery",
    titleBn: "এইচপিএসএম - বাণিজ্যিক ভবন ও যন্ত্রপাতি অর্থায়ন",
    arabicConcept: "Hire Purchase under Shirkatul Melk (HPSM)",
    tagline: "Halal financing for commercial spaces, industrial plants, and capital machinery.",
    taglineBn: "বাণিজ্যিক স্পেস, শিল্প কারখানা ও মূলধনী যন্ত্রপাতির জন্য হালাল বিনিয়োগ।",
    description:
      "Enables businesses and entrepreneurs to procure industrial machinery, commercial transport, and corporate office spaces through Shariah-compliant asset co-ownership.",
    descriptionBn:
      "ব্যবসায়ী ও শিল্পোদ্যোক্তাদের জন্য শরীয়াহসম্মত সম্পদ অংশীদারিত্বের মাধ্যমে শিল্প যন্ত্রপাতি, বাণিজ্যিক পরিবহন ও অফিস স্পেস ক্রয়ের বিনিয়োগ সুবিধা।",
    features: [
      "Financing up to 80% of machinery invoice value",
      "Tenures: 2 to 7 years",
      "Direct asset verification by Islamic banking inspection team",
    ],
    featuresBn: [
      "যন্ত্রপাতির ইনভয়েস মূল্যের ৮০% পর্যন্ত বিনিয়োগ",
      "মেয়াদ: ২ থেকে ৭ বছর",
      "ইসলামিক ব্যাংকিং পরিদর্শন দল কর্তৃক সরাসরি সম্পদ যাচাই",
    ],
    profitSharingRatio: "Asset lease rate agreed upfront",
    profitSharingRatioBn: "পূর্বনির্ধারিত সম্পদ ইজারা হার",
    tenure: "2 to 7 Years",
    tenureBn: "২ থেকে ৭ বছর",
    shariahBasis: "HPSM / Ijara wa Iqtina",
    shariahBasisBn: "এইচপিএসএম / ইজারা ওয়া ইকতিনা",
  },
];
