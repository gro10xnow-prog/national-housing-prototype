"use client";

import React, { useState } from "react";
import Link from "next/link";
import { newsNoticesData } from "@/data/news";
import { Newspaper, Calendar, Download, Pin, ChevronRight } from "lucide-react";
import LocalizedHeader from "@/components/ui/LocalizedHeader";
import { useLanguage } from "@/context/LanguageContext";

const CATEGORIES = [
  { id: "all", labelEn: "All Notices", labelBn: "সকল বিজ্ঞপ্তি" },
  { id: "AGM & Dividend", labelEn: "AGM & Dividend", labelBn: "এজিএম ও লভ্যাংশ" },
  { id: "Regulatory", labelEn: "Regulatory", labelBn: "নিয়ন্ত্রক সংস্থা" },
  { id: "Product", labelEn: "Product", labelBn: "পণ্য ও সেবা" },
  { id: "CSR", labelEn: "CSR", labelBn: "সিএসআর" },
] as const;

export default function NoticeBoardClient() {
  const { lang } = useLanguage();
  const [selectedCat, setSelectedCat] = useState<string>("all");

  const filteredNotices = newsNoticesData.filter(
    (n) => selectedCat === "all" || n.category === selectedCat
  );

  return (
    <div className="py-12 bg-slate-50 min-h-screen">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 space-y-10">
        {/* Breadcrumb */}
        <div className="flex items-center space-x-2 text-xs text-slate-500">
          <Link href="/" className="hover:text-nhfil-blue">
            {lang === "bn" ? "হোম" : "Home"}
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
          <span className="font-semibold text-slate-800">
            {lang === "bn" ? "নোটিশ বোর্ড" : "Notice Board"}
          </span>
        </div>

        {/* Header */}
        <LocalizedHeader
          badgeEn="Corporate Communications"
          badgeBn="কর্পোরেট যোগাযোগ"
          titleEn="Official Notice Board & Circulars"
          titleBn="অফিসিয়াল নোটিশ বোর্ড ও সার্কুলার"
          descEn="Statutory notifications, shareholder meetings, dividend declarations, regulatory updates, and public disclosures from National Housing Finance PLC."
          descBn="ন্যাশনাল হাউজিং ফাইন্যান্স পিএলসি-এর বিধিবদ্ধ বিজ্ঞপ্তি, বার্ষিক সাধারণ সভা, লভ্যাংশ ঘোষণা ও নিয়ন্ত্রক তথ্য।"
          icon={<Newspaper className="w-4 h-4" />}
        />

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setSelectedCat(cat.id)}
              className={`px-4 py-2 rounded-full text-xs font-bold transition-all ${
                selectedCat === cat.id
                  ? "bg-nhfil-navy text-white shadow-sm"
                  : "bg-white text-slate-600 border border-slate-200 hover:border-nhfil-blue"
              }`}
            >
              {lang === "bn" ? cat.labelBn : cat.labelEn}
            </button>
          ))}
        </div>

        {/* Notices List */}
        <div className="space-y-4">
          {filteredNotices.map((notice) => (
            <div
              key={notice.id}
              className={`p-6 sm:p-8 rounded-3xl bg-white border transition-all duration-200 ${
                notice.pinned
                  ? "border-nhfil-blue/40 shadow-card hover:border-nhfil-blue"
                  : "border-slate-200 shadow-sm hover:shadow-card"
              }`}
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                <div className="flex items-center space-x-2">
                  {notice.pinned && (
                    <span className="inline-flex items-center space-x-1 px-2.5 py-0.5 rounded-full bg-nhfil-blue text-white text-[10px] font-bold uppercase">
                      <Pin className="w-3 h-3" />
                      <span>{lang === "bn" ? "গুরুত্বপূর্ণ" : "Pinned"}</span>
                    </span>
                  )}
                  <span className="px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700 text-[10px] font-bold uppercase">
                    {lang === "bn" && notice.categoryBn ? notice.categoryBn : notice.category}
                  </span>
                </div>
                <div className="flex items-center space-x-1 text-xs text-slate-400">
                  <Calendar className="w-3.5 h-3.5" />
                  <span>{lang === "bn" && notice.dateBn ? notice.dateBn : notice.date}</span>
                </div>
              </div>

              <h2 className="text-lg sm:text-xl font-bold text-slate-900 font-heading mb-2">
                {lang === "bn" && notice.titleBn ? notice.titleBn : notice.title}
              </h2>

              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">
                {lang === "bn" && notice.summaryBn ? notice.summaryBn : notice.summary}
              </p>

              {notice.fileUrl && (
                <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-[11px] text-slate-400">
                    {lang === "bn" ? "পিডিএফ নথি" : "PDF Document"}{" "}
                    {notice.fileSize ? `(${notice.fileSize})` : ""}
                  </span>
                  <a
                    href={notice.fileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center space-x-1.5 px-4 py-2 bg-slate-100 hover:bg-nhfil-blue hover:text-white text-slate-700 text-xs font-bold rounded-xl transition-colors"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>
                      {lang === "bn" ? "অফিসিয়াল পিডিএফ ডাউনলোড" : "Download Official PDF"}
                    </span>
                  </a>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Share Department Contact */}
        <div className="p-6 rounded-3xl bg-nhfil-navy text-white flex flex-col sm:flex-row justify-between items-center gap-4 text-xs">
          <div>
            <p className="font-bold text-sm">
              {lang === "bn"
                ? "প্রত্যয়িত কপি বা পুরোনো শেয়ারহোল্ডার সার্কুলার প্রয়োজন?"
                : "Need certified copies or archive shareholder circulars?"}
            </p>
            <p className="text-slate-300 mt-0.5">
              {lang === "bn"
                ? "যোগাযোগ করুন: শেয়ার ও কর্পোরেট অ্যাফেয়ার্স বিভাগ • share@nationalhousingbd.com"
                : "Contact Share & Corporate Affairs Department • share@nationalhousingbd.com"}
            </p>
          </div>
          <Link
            href="/contact-us"
            className="px-5 py-2.5 bg-nhfil-blue hover:bg-nhfil-blue-600 text-white font-bold rounded-xl transition-colors shrink-0"
          >
            {lang === "bn" ? "বিভাগে যোগাযোগ করুন" : "Contact Department"}
          </Link>
        </div>
      </div>
    </div>
  );
}
