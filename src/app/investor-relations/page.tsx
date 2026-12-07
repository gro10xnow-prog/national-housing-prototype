"use client";

import React from "react";
import Link from "next/link";
import {
  TrendingUp,
  FileText,
  Download,
  Calendar,
  ChevronRight,
  PieChart
} from "lucide-react";
import LocalizedHeader from "@/components/ui/LocalizedHeader";
import { useLanguage } from "@/context/LanguageContext";

export default function InvestorRelationsPage() {
  const { lang } = useLanguage();

  const financialReports = [
    {
      year: "2025",
      title: lang === "bn" ? "বার্ষিক প্রতিবেদন ২০২৫ (নিরীক্ষিত)" : "Annual Report 2025 (Audited)",
      size: "8.4 MB",
      date: lang === "bn" ? "এপ্রিল ২০২৬" : "April 2026",
    },
    {
      year: "2024",
      title: lang === "bn" ? "বার্ষিক প্রতিবেদন ২০২৪ (নিরীক্ষিত)" : "Annual Report 2024 (Audited)",
      size: "7.9 MB",
      date: lang === "bn" ? "এপ্রিল ২০২৫" : "April 2025",
    },
    {
      year: "2023",
      title: lang === "bn" ? "বার্ষিক প্রতিবেদন ২০২৩ (নিরীক্ষিত)" : "Annual Report 2023 (Audited)",
      size: "7.5 MB",
      date: lang === "bn" ? "এপ্রিল ২০২৪" : "April 2024",
    },
    {
      year: "2022",
      title: lang === "bn" ? "বার্ষিক প্রতিবেদন ২০২২ (নিরীক্ষিত)" : "Annual Report 2022 (Audited)",
      size: "6.8 MB",
      date: lang === "bn" ? "এপ্রিল ২০২৩" : "April 2023",
    },
  ];

  const quarterlyReports = [
    {
      period: "Q2 2026",
      title:
        lang === "bn"
          ? "অর্ধবার্ষিক অনিরীক্ষিত আর্থিক বিবরণী (জানুয়ারি–জুন ২০২৬)"
          : "Half-Yearly Un-Audited Financial Statements (Jan-Jun 2026)",
      date: lang === "bn" ? "২৮ জুলাই ২০২৬" : "July 28, 2026",
    },
    {
      period: "Q1 2026",
      title:
        lang === "bn"
          ? "প্রথম প্রান্তিক অনিরীক্ষিত আর্থিক বিবরণী (জানুয়ারি–মার্চ ২০২৬)"
          : "First Quarter Un-Audited Financial Statements (Jan-Mar 2026)",
      date: lang === "bn" ? "১২ মে ২০২৬" : "May 12, 2026",
    },
    {
      period: "Q3 2025",
      title:
        lang === "bn"
          ? "তৃতীয় প্রান্তিক অনিরীক্ষিত আর্থিক বিবরণী (জুলাই–সেপ্টেম্বর ২০২৫)"
          : "Third Quarter Un-Audited Financial Statements (Jul-Sep 2025)",
      date: lang === "bn" ? "১৪ নভেম্বর ২০২৫" : "November 14, 2025",
    },
  ];

  const shareholding = [
    {
      category: lang === "bn" ? "উদ্যোক্তা ও পরিচালকবৃন্দ" : "Sponsors & Directors",
      percentage: "53.82%",
      color: "bg-nhfil-navy",
    },
    {
      category: lang === "bn" ? "প্রাতিষ্ঠানিক বিনিয়োগকারী" : "Institutional Investors",
      percentage: "18.45%",
      color: "bg-nhfil-blue",
    },
    {
      category: lang === "bn" ? "সাধারণ বিনিয়োগকারী" : "General Public",
      percentage: "27.42%",
      color: "bg-amber-500",
    },
    {
      category: lang === "bn" ? "বিদেশি বিনিয়োগকারী" : "Foreign Investors",
      percentage: "0.31%",
      color: "bg-emerald-500",
    },
  ];

  return (
    <div className="py-12 bg-slate-50 min-h-screen">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-12">
        {/* Breadcrumb */}
        <div className="flex items-center space-x-2 text-xs text-slate-500">
          <Link href="/" className="hover:text-nhfil-blue">
            {lang === "bn" ? "হোম" : "Home"}
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
          <span className="font-semibold text-slate-800">
            {lang === "bn" ? "বিনিয়োগকারী সম্পর্ক" : "Investor Relations"}
          </span>
        </div>

        {/* Header */}
        <LocalizedHeader
          badgeEn="Market Transparency"
          badgeBn="বাজার স্বচ্ছতা"
          titleEn="Investor Relations & Disclosures"
          titleBn="বিনিয়োগকারী সম্পর্ক ও আর্থিক প্রকাশনা"
          descEn="Statutory financial reports, corporate governance disclosures, AGM notices, and shareholding records of National Housing Finance PLC."
          descBn="ন্যাশনাল হাউজিং ফাইন্যান্স পিএলসি-এর নিরীক্ষিত আর্থিক প্রতিবেদন, কর্পোরেট সুশাসন প্রকাশনা, এজিএম বিজ্ঞপ্তি এবং শেয়ারহোল্ডিং তথ্য।"
          icon={<TrendingUp className="w-4 h-4" />}
        />

        {/* Shareholding Structure Widget */}
        <div className="bg-white rounded-3xl p-8 sm:p-10 border border-slate-200 shadow-card space-y-6">
          <div className="flex items-center space-x-3">
            <PieChart className="w-6 h-6 text-nhfil-blue" />
            <h2 className="text-xl font-bold text-slate-900 font-heading">
              {lang === "bn"
                ? "শেয়ারহোল্ডিং কাঠামো ও মূলধন বণ্টন"
                : "Shareholding Pattern & Equity Distribution"}
            </h2>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {shareholding.map((sh, idx) => (
              <div key={idx} className="p-4 rounded-2xl bg-slate-50 border border-slate-100 space-y-1">
                <span className="text-xs text-slate-500 font-medium">{sh.category}</span>
                <p className="text-2xl font-black text-slate-900 font-heading">{sh.percentage}</p>
              </div>
            ))}
          </div>

          {/* Visual Percentage Bar */}
          <div className="h-3 w-full rounded-full overflow-hidden flex">
            {shareholding.map((sh, idx) => (
              <div
                key={idx}
                style={{ width: sh.percentage }}
                className={`${sh.color}`}
                title={`${sh.category}: ${sh.percentage}`}
              />
            ))}
          </div>
        </div>

        {/* Annual Audited Financial Reports */}
        <div className="bg-white rounded-3xl p-8 sm:p-10 border border-slate-200 shadow-card space-y-6">
          <h2 className="text-xl font-bold text-slate-900 font-heading flex items-center space-x-2">
            <FileText className="w-5 h-5 text-nhfil-blue" />
            <span>
              {lang === "bn" ? "নিরীক্ষিত বার্ষিক প্রতিবেদন" : "Audited Annual Reports"}
            </span>
          </h2>

          <div className="divide-y divide-slate-100">
            {financialReports.map((rep) => (
              <div
                key={rep.year}
                className="py-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 hover:bg-slate-50 px-2 rounded-xl transition-colors"
              >
                <div>
                  <h3 className="text-sm font-bold text-slate-900">{rep.title}</h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    {lang === "bn"
                      ? `প্রকাশিত: ${rep.date} • ফাইল সাইজ: ${rep.size}`
                      : `Published: ${rep.date} • File Size: ${rep.size}`}
                  </p>
                </div>

                <a
                  href={`https://www.nationalhousingbd.com/financial-report`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 bg-nhfil-blue hover:bg-nhfil-blue-600 text-white text-xs font-bold rounded-xl flex items-center space-x-2 transition-colors shrink-0 shadow-sm"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>{lang === "bn" ? "পিডিএফ ডাউনলোড" : "Download PDF"}</span>
                </a>
              </div>
            ))}
          </div>
        </div>

        {/* Quarterly Financial Disclosures */}
        <div className="bg-white rounded-3xl p-8 sm:p-10 border border-slate-200 shadow-card space-y-6">
          <h2 className="text-xl font-bold text-slate-900 font-heading flex items-center space-x-2">
            <Calendar className="w-5 h-5 text-amber-500" />
            <span>
              {lang === "bn"
                ? "ত্রৈমাসিক আর্থিক বিবরণী (PSI)"
                : "Quarterly Financial Disclosures (PSI)"}
            </span>
          </h2>

          <div className="divide-y divide-slate-100">
            {quarterlyReports.map((q, idx) => (
              <div
                key={idx}
                className="py-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 hover:bg-slate-50 px-2 rounded-xl transition-colors"
              >
                <div>
                  <span className="px-2 py-0.5 rounded-full bg-slate-100 text-[10px] font-bold text-slate-700 uppercase">
                    {q.period}
                  </span>
                  <h3 className="text-sm font-bold text-slate-900 mt-1">{q.title}</h3>
                  <p className="text-xs text-slate-400 mt-0.5">
                    {lang === "bn" ? `প্রকাশিত: ${q.date}` : `Released: ${q.date}`}
                  </p>
                </div>

                <a
                  href={`https://www.nationalhousingbd.com/financial-report`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1.5 border border-slate-200 hover:border-nhfil-blue text-slate-700 hover:text-nhfil-blue text-xs font-semibold rounded-xl flex items-center space-x-1.5 transition-colors shrink-0"
                >
                  <Download className="w-3 h-3" />
                  <span>{lang === "bn" ? "বিবরণী দেখুন" : "View Statement"}</span>
                </a>
              </div>
            ))}
          </div>
        </div>

        {/* Investor Relations Contact Desk */}
        <div className="bg-nhfil-navy text-white rounded-3xl p-8 sm:p-10 space-y-4">
          <h3 className="text-xl font-bold font-heading">
            {lang === "bn"
              ? "শেয়ার ও বিনিয়োগকারী সম্পর্ক বিভাগ"
              : "Share & Investor Relations Department"}
          </h3>
          <p className="text-xs sm:text-sm text-slate-300 max-w-2xl leading-relaxed">
            {lang === "bn"
              ? "ন্যাশনাল প্লাজা (৭ম ও ৮ম তলা), ১০৯ বীর উত্তম সি.আর. দত্ত রোড, ঢাকা-১২০৫ • ফোন: +৮৮ ০২ ৯৬৭০৬১২-৪ এক্সটেনশন: ১৪১ • ইমেইল: share@nationalhousingbd.com"
              : "National Plaza (7th & 8th floor), 109 Bir Uttam C.R. Dutta Road, Dhaka-1205 • Phone: +88 02 9670612-4 Ext: 141 • Email: share@nationalhousingbd.com"}
          </p>
        </div>
      </div>
    </div>
  );
}
