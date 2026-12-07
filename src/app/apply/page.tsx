"use client";

import React, { useState, useMemo, Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { loanProducts } from "@/data/loans";
import { depositSchemes } from "@/data/deposits";
import { calculateLoanEmi } from "@/lib/calculations";
import { formatBDT, formatBDTLarge } from "@/lib/utils";
import { useLanguage } from "@/context/LanguageContext";
import PrintReceipt from "@/components/tools/PrintReceipt";
import {
  Sparkles,
  CheckCircle2,
  FileCheck2,
  ShieldCheck,
  Calculator,
  Printer,
  ArrowRight,
  Copy,
  Check,
  Compass,
  Send,
  Briefcase,
  User,
  Globe,
  Moon,
  Landmark,
} from "lucide-react";

type ApplicantType = "salaried" | "business" | "nrb";
type FinanceMode = "conventional" | "shariah";

const BANGLADESH_DISTRICTS = [
  "Dhaka", "Chattogram", "Gazipur", "Bogura", "Rangpur", "Rajshahi", "Feni",
  "Cumilla", "Sylhet", "Khulna", "Barishal", "Mymensingh", "Narayanganj", "Cox's Bazar",
];

function ApplyConciergeContent() {
  const { lang, toBengaliNum } = useLanguage();
  const isBn = lang === "bn";
  const searchParams = useSearchParams();

  const paramAmount = Number(searchParams.get("amount")) || 0;
  const paramTenure = Number(searchParams.get("tenure")) || 15;
  const paramRate = Number(searchParams.get("rate")) || 9.5;
  const paramMode = searchParams.get("mode") === "shariah" ? "shariah" : "conventional";
  const paramProduct = searchParams.get("product") || "";

  const [viewMode, setViewMode] = useState<"concierge" | "form">("concierge");

  // Agentic Concierge Inputs
  const [applicantType, setApplicantType] = useState<ApplicantType>("salaried");
  const [financeMode, setFinanceMode] = useState<FinanceMode>(paramMode);
  const [propertyValue, setPropertyValue] = useState<number>(
    paramAmount > 0 ? Math.round(paramAmount / 0.7) : 7000000
  );
  const [monthlyIncome, setMonthlyIncome] = useState<number>(180000);
  const [tenureYears, setTenureYears] = useState<number>(
    Math.min(20, Math.max(1, paramTenure))
  );
  const [ratePercent, setRatePercent] = useState<number>(paramRate || 9.5);

  // Formal Submission Form State
  const [productType, setProductType] = useState<"loan" | "deposit">("loan");
  const [selectedProduct, setSelectedProduct] = useState(
    paramProduct || (paramMode === "shariah" ? "HPSM Home & Commercial Financing" : loanProducts[0].title)
  );
  const [desiredAmount, setDesiredAmount] = useState(
    paramAmount > 0 ? String(paramAmount) : ""
  );
  const [preferredBranch, setPreferredBranch] = useState("Corporate Head Office (Gulshan)");
  const [nidNumber, setNidNumber] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    contactNumber: "",
    email: "",
    district: "Dhaka",
    address: "",
    employerOrBusiness: "",
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [referenceId, setReferenceId] = useState("");
  const [copied, setCopied] = useState(false);

  // Agentic Pre-Qualification Math (70% LTV cap + 50% DBR income capacity)
  const preQual = useMemo(() => {
    const ltvCap = Math.round(propertyValue * 0.7);
    const maxAllowedEmi = Math.round(monthlyIncome * 0.5);
    const monthlyRate = ratePercent / 12 / 100;
    const n = tenureYears * 12;
    const dbrCap =
      monthlyRate > 0
        ? Math.round(
            (maxAllowedEmi * (Math.pow(1 + monthlyRate, n) - 1)) /
              (monthlyRate * Math.pow(1 + monthlyRate, n))
          )
        : maxAllowedEmi * n;

    const maxEligibleLoan = Math.max(500000, Math.min(ltvCap, dbrCap, 25000000));
    const effectiveLtv = propertyValue > 0 ? Math.round((maxEligibleLoan / propertyValue) * 100) : 70;
    const emiResult = calculateLoanEmi(maxEligibleLoan, ratePercent, tenureYears);
    const limitingFactor =
      ltvCap <= dbrCap
        ? lang === "bn"
          ? "সম্পত্তির ৭০% এলটিভি সীমা"
          : "70% Property LTV Cap"
        : lang === "bn"
        ? "মাসিক আয়ের ৫০% ডিবিআর সীমা"
        : "50% Monthly Income DBR Capacity";

    return {
      ltvCap,
      dbrCap,
      maxEligibleLoan,
      effectiveLtv,
      monthlyEmi: emiResult.monthlyEmi,
      totalInterest: emiResult.totalInterest,
      limitingFactor,
    };
  }, [propertyValue, monthlyIncome, tenureYears, ratePercent, lang]);

  // Tailored Document Checklist
  const checklist = useMemo(() => {
    const base =
      applicantType === "salaried"
        ? isBn
          ? [
              "স্মার্ট এনআইডি / পাসপোর্ট ও ২ কপি পাসপোর্ট সাইজের ছবি",
              "চাকরির প্রত্যয়নপত্র এবং সর্বশেষ ৩ মাসের বেতনের স্লিপ",
              "বেতন জমা হওয়ার প্রমাণসহ বিগত ১২ মাসের ব্যাংক স্টেটমেন্ট",
              "হালনাগাদ ই-টিআইএন (e-TIN) সনদ ও সর্বশেষ আয়কর রিটার্ন",
            ]
          : [
              "Smart NID / Passport & 2 passport-sized photographs",
              "Employment Certificate & last 3 months' salary slips",
              "12-month bank statement reflecting salary credits",
              "Updated e-TIN certificate & latest income tax return",
            ]
        : applicantType === "business"
        ? isBn
          ? [
              "স্মার্ট এনআইডি / পাসপোর্ট ও ২ কপি পাসপোর্ট সাইজের ছবি",
              "বৈধ ট্রেড লাইসেন্স (ন্যূনতম ৩ বছরের ব্যবসার অভিজ্ঞতা)",
              "বিগত ৩ বছরের নিরীক্ষিত আর্থিক বিবরণী ও আয়কর রিটার্ন",
              "১২ মাসের ব্যবসায়িক ও ব্যক্তিগত ব্যাংক স্টেটমেন্ট",
            ]
          : [
              "Smart NID / Passport & 2 passport-sized photographs",
              "Valid Trade License (minimum 3 years operational history)",
              "Last 3 years' Audited Financial Statements & Tax Returns",
              "12-month Business & Personal bank statements",
            ]
        : isBn
        ? [
            "বৈধ বাংলাদেশী পাসপোর্ট, ভিসা / ওয়ার্ক পারমিট ও স্মার্ট এনআইডি",
            "চাকরির চুক্তিপত্র / বিগত ১২ মাসের রেমিট্যান্স বিবরণী",
            "বাংলাদেশ দূতাবাস / হাইকমিশন কর্তৃক সত্যায়িত পাওয়ার অব অ্যাটর্নি",
            "স্থানীয় নমিনি বা সহ-আবেদনকারীর এনআইডি ও যোগাযোগের তথ্য",
          ]
        : [
            "Valid Bangladeshi Passport, Visa / Work Permit & Smart NID",
            "Employment Contract / Remittance statements (last 12 months)",
            "Power of Attorney (attested by Bangladesh Embassy / High Commission)",
            "Local nominee / co-applicant NID & contact particulars",
          ];

    const propertyDocs =
      financeMode === "shariah"
        ? isBn
          ? [
              "বরাদ্দপত্র / নিবন্ধিত বিক্রয় চুক্তি (এইচপিএসএম সম্পদ ডসিয়ার)",
              "রাজউক / সিডিএ / সিটি কর্পোরেশন অনুমোদিত নকশা ও মূল মালিকানা দলিল",
            ]
          : [
              "Allotment letter / Registered Sale Agreement (HPSM asset dossier)",
              "Approved plan from RAJUK / CDA / City Corporation & Title Deed",
            ]
        : isBn
        ? [
            "ডেভেলপারের সাথে বরাদ্দপত্র বা নিবন্ধিত বিক্রয় চুক্তি",
            "অনুমোদিত ভবন নকশা (রাজউক / সিডিএ) ও মূল দলিল / নামজারি খতিয়ান",
          ]
        : [
            "Allotment letter / Registered Sale Agreement with developer",
            "Approved building plan (RAJUK / CDA) & Title Deed / Mutation Porcha",
          ];

    return [...base, ...propertyDocs];
  }, [applicantType, financeMode, isBn]);

  const handleProceedToForm = () => {
    setDesiredAmount(String(preQual.maxEligibleLoan));
    setSelectedProduct(
      financeMode === "shariah" ? "HPSM Home & Commercial Financing" : "Flat Purchase Loan"
    );
    setViewMode("form");
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const randomRef = "NHFIL-" + Math.floor(100000 + Math.random() * 900000);
    setReferenceId(randomRef);
    setIsSubmitted(true);

    try {
      const record = {
        referenceId: randomRef,
        name: formData.name || "Applicant",
        contactNumber: formData.contactNumber || "01700-000000",
        email: formData.email,
        product: selectedProduct,
        productType,
        amount: desiredAmount ? formatBDT(Number(desiredAmount)) : formatBDT(preQual.maxEligibleLoan),
        branch: preferredBranch,
        submittedAt: new Date().toISOString(),
        currentStage: 2,
      };
      const existing = JSON.parse(localStorage.getItem("nhfil_applications") || "[]");
      localStorage.setItem("nhfil_applications", JSON.stringify([record, ...existing]));
    } catch {
      // ignore storage failure
    }
  };

  const copyRef = () => {
    if (!referenceId) return;
    navigator.clipboard?.writeText(referenceId).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (isSubmitted) {
    return (
      <div className="py-16 bg-slate-50 min-h-screen">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 space-y-6">
          <div className="bg-white rounded-3xl p-8 sm:p-10 shadow-[0_8px_30px_rgb(0,0,0,0.05)] text-center space-y-5">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-9 h-9" />
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 font-heading">
              {lang === "bn" ? "আবেদন সফলভাবে গৃহীত হয়েছে" : "Application Logged Successfully"}
            </h1>
            <p className="text-sm text-slate-600 max-w-lg mx-auto">
              {lang === "bn"
                ? "আপনার আবেদনটি এনএইচএফআইএল আন্ডাররাইটিং ডেস্কে সংরক্ষিত হয়েছে।"
                : "Your pre-qualification & application dossier has been logged for branch credit underwriting."}
            </p>

            <div className="inline-flex items-center space-x-3 px-5 py-3 rounded-2xl bg-slate-100">
              <span className="font-mono text-lg font-black text-nhfil-navy">{referenceId}</span>
              <button
                type="button"
                onClick={copyRef}
                className="p-1.5 rounded-lg bg-white text-slate-600 hover:text-nhfil-blue shadow-xs"
                aria-label="Copy Reference ID"
              >
                {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>

            <div className="flex flex-wrap justify-center gap-3 pt-4">
              <Link
                href={`/track-application?ref=${referenceId}`}
                className="px-6 py-3 rounded-full bg-nhfil-navy text-white text-xs font-bold uppercase tracking-wider inline-flex items-center space-x-2"
              >
                <Compass className="w-4 h-4" />
                <span>{lang === "bn" ? "আবেদনের অবস্থা ট্র্যাক করুন" : "Track Application Lifecycle"}</span>
              </Link>
              <button
                type="button"
                onClick={() => window.print()}
                className="px-6 py-3 rounded-full bg-slate-100 text-slate-800 text-xs font-bold uppercase tracking-wider inline-flex items-center space-x-2"
              >
                <Printer className="w-4 h-4" />
                <span>{isBn ? "রসিদ প্রিন্ট করুন" : "Print Receipt"}</span>
              </button>
            </div>
          </div>

          <PrintReceipt
            referenceId={referenceId}
            productType={productType}
            selectedProduct={selectedProduct}
            desiredAmount={desiredAmount || String(preQual.maxEligibleLoan)}
            preferredBranch={preferredBranch}
            applicantName={formData.name || "Applicant"}
            contactNumber={formData.contactNumber || "01700-000000"}
            email={formData.email}
            district={formData.district}
            address={formData.address}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="py-12 bg-[#F8FAFC] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-10">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-nhfil-blue/10 text-nhfil-blue text-xs font-bold uppercase tracking-wider mb-3">
              <Sparkles className="w-4 h-4" />
              <span>{lang === "bn" ? "ইন্টারঅ্যাক্টিভ লোন প্রি-কোয়ালিফায়ার" : "Interactive Loan Pre-Qualifier"}</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight font-heading">
              {lang === "bn"
                ? "তাৎক্ষণিক প্রাক-যোগ্যতা ও অনলাইন আবেদন"
                : "Instant Pre-Qualification & Online Application"}
            </h1>
            <p className="text-slate-600 mt-3 text-sm sm:text-base max-w-2xl leading-relaxed">
              {lang === "bn"
                ? "আপনার আয় ও সম্পত্তির মূল্য অনুযায়ী তাৎক্ষণিক সর্বোচ্চ ঋণ সীমা, মাসিক ইএমআই এবং প্রয়োজনীয় কাগজপত্রের তালিকা পান।"
                : "Answer four quick underwriting inputs to receive your instant eligible loan limit, monthly EMI, tailored document checklist, and printable pre-qualification dossier."}
            </p>
          </div>

          {/* Mode Toggle */}
          <div className="inline-flex p-1.5 rounded-full bg-white shadow-[0_8px_30px_rgb(0,0,0,0.04)] self-start">
            <button
              type="button"
              onClick={() => setViewMode("concierge")}
              className={`px-5 py-2.5 rounded-full text-xs font-bold transition-all ${
                viewMode === "concierge"
                  ? "bg-[#040B16] text-white shadow-sm"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              {lang === "bn" ? "১. লোন প্রি-কোয়ালিফায়ার" : "1. Loan Pre-Qualifier"}
            </button>
            <button
              type="button"
              onClick={() => setViewMode("form")}
              className={`px-5 py-2.5 rounded-full text-xs font-bold transition-all ${
                viewMode === "form"
                  ? "bg-[#040B16] text-white shadow-sm"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              {lang === "bn" ? "২. চূড়ান্ত আবেদন ফর্ম" : "2. Formal Application"}
            </button>
          </div>
        </div>

        {/* VIEW 1: AGENTIC CONCIERGE */}
        {viewMode === "concierge" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Guided Inputs */}
            <div className="lg:col-span-6 bg-white rounded-3xl p-6 sm:p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)] space-y-6">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-nhfil-blue">
                  {lang === "bn" ? "ধাপ ১ · আবেদনকারীর ধরন" : "Step 1 · Applicant Profile"}
                </span>
                <div className="grid grid-cols-3 gap-2.5 mt-3">
                  {[
                    { id: "salaried", label: lang === "bn" ? "চাকরিজীবী" : "Salaried", icon: <User className="w-4 h-4" /> },
                    { id: "business", label: lang === "bn" ? "ব্যবসায়ী" : "Business", icon: <Briefcase className="w-4 h-4" /> },
                    { id: "nrb", label: lang === "bn" ? "প্রবাসী (NRB)" : "NRB", icon: <Globe className="w-4 h-4" /> },
                  ].map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setApplicantType(opt.id as ApplicantType)}
                      className={`p-3 rounded-2xl text-xs font-bold flex flex-col items-center gap-1.5 transition-all ${
                        applicantType === opt.id
                          ? "bg-[#040B16] text-white shadow-md"
                          : "bg-slate-100 text-slate-700 hover:bg-slate-200/70"
                      }`}
                    >
                      {opt.icon}
                      <span>{opt.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-nhfil-blue">
                  {lang === "bn" ? "ধাপ ২ · অর্থায়ন পদ্ধতি" : "Step 2 · Financing Mode"}
                </span>
                <div className="grid grid-cols-2 gap-3 mt-3">
                  <button
                    type="button"
                    onClick={() => {
                      setFinanceMode("conventional");
                      setRatePercent(9.5);
                    }}
                    className={`p-3.5 rounded-2xl text-xs font-bold flex items-center justify-center space-x-2 transition-all ${
                      financeMode === "conventional"
                        ? "bg-nhfil-blue text-white shadow-md"
                        : "bg-slate-100 text-slate-700 hover:bg-slate-200/70"
                    }`}
                  >
                    <Landmark className="w-4 h-4" />
                    <span>{lang === "bn" ? "কনভেনশনাল মর্টগেজ" : "Conventional Mortgage"}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setFinanceMode("shariah");
                      setRatePercent(9.5);
                    }}
                    className={`p-3.5 rounded-2xl text-xs font-bold flex items-center justify-center space-x-2 transition-all ${
                      financeMode === "shariah"
                        ? "bg-nhfil-islamic-green text-white shadow-md"
                        : "bg-slate-100 text-slate-700 hover:bg-slate-200/70"
                    }`}
                  >
                    <Moon className="w-4 h-4" />
                    <span>{lang === "bn" ? "শরীয়াহ / ইসলামিক (HPSM)" : "Islamic / Shariah (HPSM)"}</span>
                  </button>
                </div>
              </div>

              {/* Property Value */}
              <div className="space-y-2">
                <div className="flex justify-between text-xs font-bold">
                  <label htmlFor="propVal" className="text-slate-700">
                    {lang === "bn" ? "ধাপ ৩ · সম্পত্তির আনুমানিক মূল্য" : "Step 3 · Estimated Property Value"}
                  </label>
                  <span className="text-nhfil-blue tabular-nums">{formatBDT(propertyValue)}</span>
                </div>
                <input
                  id="propVal"
                  type="range"
                  min={2000000}
                  max={40000000}
                  step={500000}
                  value={propertyValue}
                  onChange={(e) => setPropertyValue(Number(e.target.value))}
                  className="w-full"
                />
                <div className="flex justify-between text-[11px] text-slate-400">
                  <span>{isBn ? "৳ ২০ লক্ষ" : "৳ 20 Lakh"}</span>
                  <span>{formatBDTLarge(propertyValue)}</span>
                  <span>{isBn ? "৳ ৪ কোটি" : "৳ 4 Crore"}</span>
                </div>
              </div>

              {/* Monthly Income */}
              <div className="space-y-2">
                <div className="flex justify-between text-xs font-bold">
                  <label htmlFor="incVal" className="text-slate-700">
                    {lang === "bn" ? "ধাপ ৪ · মাসিক নিট আয়" : "Step 4 · Monthly Net Income"}
                  </label>
                  <span className="text-emerald-600 tabular-nums">{formatBDT(monthlyIncome)}</span>
                </div>
                <input
                  id="incVal"
                  type="range"
                  min={50000}
                  max={1000000}
                  step={10000}
                  value={monthlyIncome}
                  onChange={(e) => setMonthlyIncome(Number(e.target.value))}
                  className="w-full"
                />
                <div className="flex justify-between text-[11px] text-slate-400">
                  <span>{isBn ? "৳ ৫০ হাজার" : "৳ 50k"}</span>
                  <span>{formatBDTLarge(monthlyIncome)} {isBn ? "/ মাস" : "/ mo"}</span>
                  <span>{isBn ? "৳ ১০ লক্ষ" : "৳ 10 Lakh"}</span>
                </div>
              </div>

              {/* Tenure */}
              <div className="space-y-2">
                <div className="flex justify-between text-xs font-bold">
                  <label htmlFor="tenVal" className="text-slate-700">
                    {lang === "bn" ? "পরিশোধের মেয়াদ" : "Preferred Repayment Tenure"}
                  </label>
                  <span className="text-slate-900 tabular-nums">
                    {isBn ? `${toBengaliNum(tenureYears)} বছর` : `${tenureYears} Years`}
                  </span>
                </div>
                <input
                  id="tenVal"
                  type="range"
                  min={3}
                  max={20}
                  step={1}
                  value={tenureYears}
                  onChange={(e) => setTenureYears(Number(e.target.value))}
                  className="w-full"
                />
              </div>
            </div>

            {/* Live Agentic Underwriting Dossier */}
            <div className="lg:col-span-6 space-y-6">
              <div className="rounded-3xl bg-[#040B16] text-white p-6 sm:p-8 shadow-[0_20px_50px_rgba(4,11,22,0.18)] space-y-6 relative overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(0,159,225,0.22),transparent_60%)] pointer-events-none" />
                <div className="relative z-10 flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-[11px] font-bold uppercase tracking-wider">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span>{lang === "bn" ? "প্রাক-যোগ্যতা অনুমোদিত" : "In-Principle Pre-Qualified"}</span>
                  </span>
                  <span className="text-[11px] text-slate-400 font-mono">
                    {financeMode === "shariah" ? "HPSM Shariah" : "Conventional"} · {ratePercent}% p.a.
                  </span>
                </div>

                <div className="relative z-10">
                  <span className="text-xs uppercase tracking-wider text-slate-400 font-semibold">
                    {lang === "bn" ? "সর্বোচ্চ অনুমোদনযোগ্য ঋণ" : "Maximum Eligible Loan"}
                  </span>
                  <div className="text-4xl sm:text-5xl font-black font-heading text-sky-300 mt-1 tabular-nums">
                    {formatBDT(preQual.maxEligibleLoan)}
                  </div>
                  <p className="text-xs text-slate-300 mt-1.5">
                    {formatBDTLarge(preQual.maxEligibleLoan)} · {preQual.effectiveLtv}% LTV ·{" "}
                    <span className="text-slate-400">{preQual.limitingFactor}</span>
                  </p>
                </div>

                <div className="relative z-10 grid grid-cols-2 gap-4 pt-4 border-t border-white/10 tabular-nums">
                  <div>
                    <span className="text-[10px] uppercase tracking-wider text-slate-400 block">
                      {lang === "bn" ? "মাসিক ইএমআই" : "Estimated Monthly EMI"}
                    </span>
                    <strong className="text-xl font-black text-white">
                      {formatBDT(preQual.monthlyEmi)}
                    </strong>
                  </div>
                  <div>
                    <span className="text-[10px] uppercase tracking-wider text-slate-400 block">
                      {lang === "bn" ? "সর্বোচ্চ ৫০% ডিবিআর" : "50% Income DBR Cap"}
                    </span>
                    <strong className="text-xl font-black text-emerald-400">
                      {formatBDT(Math.round(monthlyIncome * 0.5))}/mo
                    </strong>
                  </div>
                </div>

                <div className="relative z-10 flex flex-wrap gap-3 pt-2">
                  <button
                    type="button"
                    onClick={handleProceedToForm}
                    className="flex-1 min-w-[200px] py-3.5 px-5 rounded-full bg-nhfil-blue hover:bg-sky-400 text-white text-xs font-bold uppercase tracking-wider inline-flex items-center justify-center space-x-2 transition-colors shadow-lg"
                  >
                    <span>
                      {lang === "bn" ? "এই ঋণের আবেদন জমা দিন" : "Proceed with Pre-Filled Loan"}
                    </span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="py-3.5 px-5 rounded-full bg-white/10 hover:bg-white/20 text-white text-xs font-bold uppercase tracking-wider inline-flex items-center space-x-2 transition-colors"
                  >
                    <Printer className="w-4 h-4" />
                    <span>{lang === "bn" ? "ডসিয়ার প্রিন্ট" : "Print Dossier"}</span>
                  </button>
                </div>
              </div>

              {/* Tailored Document Checklist */}
              <div className="bg-white rounded-3xl p-6 shadow-[0_8px_30px_rgb(0,0,0,0.04)] space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-base font-bold text-slate-900 font-heading flex items-center space-x-2">
                    <FileCheck2 className="w-4 h-4 text-nhfil-blue" />
                    <span>
                      {lang === "bn"
                        ? "আপনার প্রয়োজনীয় কাগজপত্রের তালিকা"
                        : "Required Document Checklist"}
                    </span>
                  </h2>
                  <span className="text-[11px] font-bold uppercase px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-600">
                    {applicantType.toUpperCase()}
                  </span>
                </div>
                <ul className="space-y-2.5">
                  {checklist.map((doc) => (
                    <li key={doc} className="flex items-start space-x-2.5 text-xs text-slate-600">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                      <span>{doc}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}

        {/* VIEW 2: FORMAL SUBMISSION FORM */}
        {viewMode === "form" && (
          <form
            onSubmit={handleSubmit}
            className="max-w-3xl mx-auto bg-white rounded-3xl p-6 sm:p-10 shadow-[0_8px_30px_rgb(0,0,0,0.04)] space-y-6"
          >
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <h2 className="text-xl font-bold text-slate-900 font-heading">
                {lang === "bn" ? "আনুষ্ঠানিক আবেদন ফর্ম" : "Formal Application Submission"}
              </h2>
              <button
                type="button"
                onClick={() => setViewMode("concierge")}
                className="text-xs font-bold text-nhfil-blue hover:underline inline-flex items-center space-x-1"
              >
                <Calculator className="w-3.5 h-3.5" />
                <span>{isBn ? "লোন প্রি-কোয়ালিফায়ারে ফিরুন" : "Back to AI Concierge"}</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  {isBn ? "পণ্যের ধরন" : "Product Category"}
                </label>
                <select
                  value={productType}
                  onChange={(e) => {
                    const next = e.target.value as "loan" | "deposit";
                    setProductType(next);
                    setSelectedProduct(
                      next === "loan" ? loanProducts[0].title : depositSchemes[0].title
                    );
                  }}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-semibold"
                >
                  <option value="loan">{isBn ? "গৃহঋণ ও এসএমই ঋণ" : "Home & SME Loans"}</option>
                  <option value="deposit">{isBn ? "আমানত ও সঞ্চয় স্কিম" : "Deposit & Wealth Schemes"}</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  {isBn ? "নির্দিষ্ট পণ্য নির্বাচন করুন" : "Specific Product"}
                </label>
                <select
                  value={selectedProduct}
                  onChange={(e) => setSelectedProduct(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-semibold"
                >
                  {(productType === "loan" ? loanProducts : depositSchemes).map((item) => (
                    <option key={item.id} value={item.title}>
                      {isBn ? item.titleBn || item.title : item.title}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  {isBn ? "পূর্ণ নাম (এনআইডি অনুযায়ী)" : "Full Name (as per NID)"}
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder={isBn ? "যেমন: তানভীর আহমেদ" : "e.g., Tanvir Ahmed"}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  {isBn ? "মোবাইল নম্বর" : "Mobile Number"}
                </label>
                <input
                  type="tel"
                  required
                  value={formData.contactNumber}
                  onChange={(e) => setFormData({ ...formData, contactNumber: e.target.value })}
                  placeholder="e.g., 01711-XXXXXX"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  {isBn ? "ই-মেইল ঠিকানা" : "Email Address"}
                </label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="name@company.com"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  {isBn ? "এনআইডি / স্মার্ট কার্ড নম্বর" : "NID / Smart Card No."}
                </label>
                <input
                  type="text"
                  value={nidNumber}
                  onChange={(e) => setNidNumber(e.target.value)}
                  placeholder={isBn ? "১০ বা ১৭ ডিজিটের এনআইডি" : "10 or 17 digit NID"}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  {isBn ? "কাঙ্ক্ষিত পরিমাণ (টাকা)" : "Desired Amount (BDT)"}
                </label>
                <input
                  type="number"
                  value={desiredAmount}
                  onChange={(e) => setDesiredAmount(e.target.value)}
                  placeholder={String(preQual.maxEligibleLoan)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  {isBn ? "পছন্দের জেলা / শাখা" : "Preferred District / Branch"}
                </label>
                <select
                  value={preferredBranch}
                  onChange={(e) => setPreferredBranch(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs"
                >
                  <option value="Corporate Head Office (Gulshan)">
                    {isBn ? "কর্পোরেট প্রধান কার্যালয় (গুলশান)" : "Corporate Head Office (Gulshan)"}
                  </option>
                  {BANGLADESH_DISTRICTS.map((d) => (
                    <option key={d} value={`${d} Branch`}>
                      {d}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3.5 rounded-full bg-[#040B16] hover:bg-nhfil-blue text-white text-xs font-bold uppercase tracking-wider inline-flex items-center justify-center space-x-2 transition-colors shadow-lg"
            >
              <Send className="w-4 h-4" />
              <span>{lang === "bn" ? "অনলাইন আবেদন জমা দিন" : "Submit Official Application"}</span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

export default function ApplyPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#F8FAFC] py-20 text-center text-sm text-slate-500">Loading Application Concierge...</div>}>
      <ApplyConciergeContent />
    </Suspense>
  );
}
