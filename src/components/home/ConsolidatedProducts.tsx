"use client";

import React, { useState } from "react";
import Link from "next/link";
import { loanProducts } from "@/data/loans";
import { depositSchemes } from "@/data/deposits";
import { islamicProducts } from "@/data/islamic";
import { useLanguage } from "@/context/LanguageContext";
import SafeImage from "../ui/SafeImage";
import { Home, PiggyBank, Moon, ArrowRight, CheckCircle2, ShieldCheck, Sparkles } from "lucide-react";

type ProductTab = "loans" | "deposits" | "islamic";

export default function ConsolidatedProducts() {
  const { lang, toBengaliNum } = useLanguage();
  const [activeTab, setActiveTab] = useState<ProductTab>("loans");

  const featuredLoans = loanProducts.filter((p) => ["5", "11", "13", "21"].includes(p.id));
  const featuredDeposits = depositSchemes.filter((d) => ["10", "9", "6", "7"].includes(d.id));
  const featuredIslamic = islamicProducts.slice(0, 4);

  const tabs: { id: ProductTab; label: string; icon: React.ReactNode; count: string }[] = [
    {
      id: "loans",
      label: lang === "bn" ? "গৃহঋণ ও এসএমই" : "Loans & Financing",
      icon: <Home className="w-4 h-4" />,
      count: lang === "bn" ? toBengaliNum(17) : "17",
    },
    {
      id: "deposits",
      label: lang === "bn" ? "আমানত ও সঞ্চয়" : "Deposit Schemes",
      icon: <PiggyBank className="w-4 h-4" />,
      count: lang === "bn" ? toBengaliNum(10) : "10",
    },
    {
      id: "islamic",
      label: lang === "bn" ? "ইসলামিক ব্যাংকিং" : "Islamic / Shariah",
      icon: <Moon className="w-4 h-4" />,
      count: lang === "bn" ? "শরীয়াহ" : "Shariah",
    },
  ];

  return (
    <section className="py-24 bg-[#F8FAFC]" id="products">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div>
            <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-white shadow-[0_4px_16px_rgb(0,0,0,0.04)] text-nhfil-navy text-xs font-bold uppercase tracking-wider mb-3">
              <ShieldCheck className="w-3.5 h-3.5 text-nhfil-blue" />
              <span>{lang === "bn" ? "আর্থিক পণ্যসমূহ" : "Financial Solutions"}</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight font-heading">
              {lang === "bn"
                ? "ঋণ, আমানত ও শরীয়াহ ভিত্তিক সেবা"
                : "Loans, Deposits & Shariah Finance"}
            </h2>
            <p className="text-slate-600 mt-3 text-sm sm:text-base max-w-2xl">
              {lang === "bn"
                ? "বাংলাদেশ ব্যাংকের অনুমোদিত সুসংগঠিত গৃহঋণ, উচ্চ-মুনাফার সঞ্চয় স্কিম এবং শতভাগ হালাল ইসলামিক ব্যাংকিং।"
                : "Bangladesh Bank licensed mortgage solutions, high-yield savings schemes, and 100% Shariah-supervised Islamic products."}
            </p>
          </div>

          {/* Pill Tab Switcher */}
          <div
            role="tablist"
            aria-label="Product Categories"
            className="inline-flex flex-wrap gap-1.5 p-1.5 rounded-full bg-white shadow-[0_8px_30px_rgb(0,0,0,0.04)] self-start lg:self-auto"
          >
            {tabs.map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center space-x-2 px-4 py-2.5 rounded-full text-xs font-bold transition-all ${
                    active
                      ? tab.id === "islamic"
                        ? "bg-nhfil-islamic-green text-white shadow-md"
                        : "bg-[#040B16] text-white shadow-md"
                      : "text-slate-600 hover:text-slate-900 hover:bg-slate-100/70"
                  }`}
                >
                  {tab.icon}
                  <span>{tab.label}</span>
                  <span
                    className={`px-2 py-0.5 rounded-full text-[10px] tabular-nums ${
                      active ? "bg-white/20 text-white" : "bg-slate-100 text-slate-600"
                    }`}
                  >
                    {tab.count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* LOANS BENTO */}
        {activeTab === "loans" && (
          <div>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {featuredLoans.map((loan, idx) => {
                const isSpotlight = idx === 0;
                const spanClass =
                  idx === 0
                    ? "lg:col-span-7"
                    : idx === 1
                    ? "lg:col-span-5"
                    : "lg:col-span-6";

                if (isSpotlight) {
                  return (
                    <article
                      key={loan.id}
                      className={`${spanClass} card-3d relative overflow-hidden rounded-3xl bg-[#040B16] text-white shadow-[0_20px_50px_rgba(4,11,22,0.18)] grid grid-cols-1 sm:grid-cols-12`}
                    >
                      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(0,159,225,0.22),transparent_60%)] pointer-events-none" />
                      <div className="sm:col-span-5 relative min-h-[210px] overflow-hidden">
                        <SafeImage
                          src={loan.image}
                          alt={lang === "bn" ? loan.titleBn || loan.title : loan.title}
                          fill
                          sizes="(max-width: 768px) 100vw, 30vw"
                          fallbackSrc="/assets/loan-flat-purchase.jpg"
                          className="object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t sm:bg-gradient-to-r from-transparent to-[#040B16]/80" />
                      </div>
                      <div className="sm:col-span-7 p-6 sm:p-8 flex flex-col justify-between relative z-10">
                        <div>
                          <span className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-nhfil-blue/20 text-sky-300 text-[10px] font-bold uppercase tracking-wider mb-3">
                            <Sparkles className="w-3 h-3" />
                            <span>
                              {lang === "bn"
                                ? `শীর্ষ ঋণ · ${loan.categoryNameBn || loan.categoryName}`
                                : `Flagship · ${loan.categoryName}`}
                            </span>
                          </span>
                          <h3 className="text-xl sm:text-2xl font-black font-heading text-white">
                            {lang === "bn" ? loan.titleBn || loan.title : loan.title}
                          </h3>
                          <p className="text-xs sm:text-sm text-slate-300 mt-2 leading-relaxed line-clamp-2">
                            {lang === "bn" ? loan.taglineBn || loan.tagline : loan.tagline}
                          </p>
                          <div className="grid grid-cols-2 gap-4 mt-5 pt-4 border-t border-white/10">
                            <div>
                              <span className="text-[10px] uppercase tracking-wider text-slate-400 block">
                                {lang === "bn" ? "সর্বোচ্চ অর্থায়ন" : "Max Financing"}
                              </span>
                              <strong className="text-lg font-black text-sky-300 tabular-nums">
                                {lang === "bn"
                                  ? `${toBengaliNum(loan.maxFinancingPercent)}% পর্যন্ত`
                                  : `Up to ${loan.maxFinancingPercent}%`}
                              </strong>
                            </div>
                            <div>
                              <span className="text-[10px] uppercase tracking-wider text-slate-400 block">
                                {lang === "bn" ? "পরিশোধের মেয়াদ" : "Repayment Tenure"}
                              </span>
                              <strong className="text-lg font-black text-white tabular-nums">
                                {lang === "bn"
                                  ? `${toBengaliNum(loan.maxTenureYears)} বছর পর্যন্ত`
                                  : `Up to ${loan.maxTenureYears} yrs`}
                              </strong>
                            </div>
                          </div>
                        </div>
                        <div className="mt-6">
                          <Link
                            href={`/loans/${loan.id}`}
                            className="inline-flex items-center space-x-2 px-5 py-2.5 rounded-full bg-nhfil-blue hover:bg-sky-400 text-white text-xs font-bold uppercase tracking-wider transition-colors"
                          >
                            <span>{lang === "bn" ? "শীর্ষ ঋণ বিস্তারিত দেখুন" : "Explore Flagship Loan"}</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </Link>
                        </div>
                      </div>
                    </article>
                  );
                }

                return (
                  <article
                    key={loan.id}
                    className={`${spanClass} card-3d bg-white rounded-3xl p-6 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_20px_40px_rgb(0,0,0,0.08)] flex flex-col justify-between group`}
                  >
                    <div className="flex flex-col sm:flex-row gap-5">
                      <div className="relative w-full sm:w-32 h-36 sm:h-32 rounded-2xl overflow-hidden bg-slate-100 shrink-0">
                        <SafeImage
                          src={loan.image}
                          alt={lang === "bn" ? loan.titleBn || loan.title : loan.title}
                          fill
                          sizes="(max-width: 768px) 100vw, 150px"
                          fallbackSrc="/assets/loan-flat-purchase.jpg"
                          className="object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-nhfil-blue">
                          {lang === "bn" ? loan.categoryNameBn || loan.categoryName : loan.categoryName}
                        </span>
                        <h3 className="text-lg font-bold text-slate-900 font-heading mt-1 group-hover:text-nhfil-blue transition-colors">
                          {lang === "bn" ? loan.titleBn || loan.title : loan.title}
                        </h3>
                        <p className="text-xs text-slate-500 mt-1.5 line-clamp-2 leading-relaxed">
                          {lang === "bn" ? loan.taglineBn || loan.tagline : loan.tagline}
                        </p>
                      </div>
                    </div>

                    <div className="mt-5 pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center space-x-5 text-xs">
                        <div>
                          <span className="text-[10px] uppercase tracking-wider text-slate-400 block">
                            {lang === "bn" ? "অর্থায়ন" : "Financing"}
                          </span>
                          <strong className="text-slate-900 tabular-nums">
                            {lang === "bn"
                              ? `${toBengaliNum(loan.maxFinancingPercent)}% পর্যন্ত`
                              : `Up to ${loan.maxFinancingPercent}%`}
                          </strong>
                        </div>
                        <div>
                          <span className="text-[10px] uppercase tracking-wider text-slate-400 block">
                            {lang === "bn" ? "মেয়াদ" : "Tenure"}
                          </span>
                          <strong className="text-slate-900 tabular-nums">
                            {lang === "bn"
                              ? `${toBengaliNum(loan.maxTenureYears)} বছর`
                              : `${loan.maxTenureYears} yrs`}
                          </strong>
                        </div>
                      </div>
                      <Link
                        href={`/loans/${loan.id}`}
                        className="inline-flex items-center space-x-1.5 px-4 py-2 rounded-full bg-slate-100 hover:bg-nhfil-navy hover:text-white text-xs font-bold text-slate-800 transition-colors"
                      >
                        <span>{lang === "bn" ? "বিস্তারিত" : "Details"}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </article>
                );
              })}
            </div>
            <div className="mt-8 flex justify-end">
              <Link
                href="/loans"
                className="inline-flex items-center space-x-2 text-xs font-bold uppercase tracking-wider text-nhfil-blue hover:text-nhfil-navy transition-colors"
              >
                <span>{lang === "bn" ? "সকল ১৭টি ঋণ সুবিধা দেখুন" : "Explore All 17 Loan Products"}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        )}

        {/* DEPOSITS BENTO */}
        {activeTab === "deposits" && (
          <div>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {featuredDeposits.map((dep, idx) => {
                const isSpotlight = idx === 0;
                const spanClass =
                  idx === 0
                    ? "lg:col-span-7"
                    : idx === 1
                    ? "lg:col-span-5"
                    : "lg:col-span-6";

                if (isSpotlight) {
                  return (
                    <article
                      key={dep.id}
                      className={`${spanClass} card-3d relative overflow-hidden rounded-3xl bg-[#040B16] text-white shadow-[0_20px_50px_rgba(4,11,22,0.18)] grid grid-cols-1 sm:grid-cols-12`}
                    >
                      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(245,158,11,0.22),transparent_60%)] pointer-events-none" />
                      <div className="sm:col-span-5 relative min-h-[210px] overflow-hidden">
                        <SafeImage
                          src={dep.image}
                          alt={lang === "bn" ? dep.titleBn || dep.title : dep.title}
                          fill
                          sizes="(max-width: 768px) 100vw, 30vw"
                          fallbackSrc="/assets/dep-housing.jpg"
                          className="object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t sm:bg-gradient-to-r from-transparent to-[#040B16]/80" />
                      </div>
                      <div className="sm:col-span-7 p-6 sm:p-8 flex flex-col justify-between relative z-10">
                        <div>
                          <span className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-amber-400/20 text-amber-300 text-[10px] font-bold uppercase tracking-wider mb-3">
                            <Sparkles className="w-3 h-3" />
                            <span>
                              {lang === "bn"
                                ? `শীর্ষ স্কিম · ${dep.categoryNameBn || dep.categoryName}`
                                : `Flagship · ${dep.categoryName}`}
                            </span>
                          </span>
                          <h3 className="text-xl sm:text-2xl font-black font-heading text-white">
                            {lang === "bn" ? dep.titleBn || dep.title : dep.title}
                          </h3>
                          <p className="text-xs sm:text-sm text-slate-300 mt-2 leading-relaxed line-clamp-2">
                            {lang === "bn" ? dep.taglineBn || dep.tagline : dep.tagline}
                          </p>
                          <div className="grid grid-cols-2 gap-4 mt-5 pt-4 border-t border-white/10">
                            <div>
                              <span className="text-[10px] uppercase tracking-wider text-slate-400 block">
                                {lang === "bn" ? "সম্ভাব্য মুনাফা" : "Indicative Yield"}
                              </span>
                              <strong className="text-lg font-black text-emerald-400 tabular-nums">
                                {lang === "bn"
                                  ? `বার্ষিক ${toBengaliNum(dep.indicativeReturnRate)}%`
                                  : `${dep.indicativeReturnRate}% p.a.`}
                              </strong>
                            </div>
                            <div>
                              <span className="text-[10px] uppercase tracking-wider text-slate-400 block">
                                {lang === "bn" ? "ন্যূনতম জমা / কিস্তি" : "Min Monthly / Deposit"}
                              </span>
                              <strong className="text-lg font-black text-white tabular-nums">
                                ৳{lang === "bn" ? toBengaliNum(dep.minDepositBDT.toLocaleString("en-IN")) : dep.minDepositBDT.toLocaleString("en-IN")}
                              </strong>
                            </div>
                          </div>
                        </div>
                        <div className="mt-6">
                          <Link
                            href={`/deposits/${dep.id}`}
                            className="inline-flex items-center space-x-2 px-5 py-2.5 rounded-full bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-bold uppercase tracking-wider transition-colors"
                          >
                            <span>{lang === "bn" ? "শীর্ষ স্কিম বিস্তারিত দেখুন" : "Explore Flagship Scheme"}</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </Link>
                        </div>
                      </div>
                    </article>
                  );
                }

                return (
                  <article
                    key={dep.id}
                    className={`${spanClass} card-3d bg-white rounded-3xl p-6 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_20px_40px_rgb(0,0,0,0.08)] flex flex-col justify-between group`}
                  >
                    <div className="flex flex-col sm:flex-row gap-5">
                      <div className="relative w-full sm:w-32 h-36 sm:h-32 rounded-2xl overflow-hidden bg-slate-100 shrink-0">
                        <SafeImage
                          src={dep.image}
                          alt={lang === "bn" ? dep.titleBn || dep.title : dep.title}
                          fill
                          sizes="(max-width: 768px) 100vw, 150px"
                          fallbackSrc="/assets/dep-housing.jpg"
                          className="object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-amber-600">
                          {lang === "bn" ? dep.categoryNameBn || dep.categoryName : dep.categoryName}
                        </span>
                        <h3 className="text-lg font-bold text-slate-900 font-heading mt-1 group-hover:text-nhfil-blue transition-colors">
                          {lang === "bn" ? dep.titleBn || dep.title : dep.title}
                        </h3>
                        <p className="text-xs text-slate-500 mt-1.5 line-clamp-2 leading-relaxed">
                          {lang === "bn" ? dep.taglineBn || dep.tagline : dep.tagline}
                        </p>
                      </div>
                    </div>

                    <div className="mt-5 pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center space-x-5 text-xs">
                        <div>
                          <span className="text-[10px] uppercase tracking-wider text-slate-400 block">
                            {lang === "bn" ? "সম্ভাব্য মুনাফা" : "Indicative Yield"}
                          </span>
                          <strong className="text-emerald-700 tabular-nums">
                            {lang === "bn"
                              ? `বার্ষিক ${toBengaliNum(dep.indicativeReturnRate)}%`
                              : `${dep.indicativeReturnRate}% p.a.`}
                          </strong>
                        </div>
                        <div>
                          <span className="text-[10px] uppercase tracking-wider text-slate-400 block">
                            {lang === "bn" ? "ন্যূনতম জমা" : "Min Deposit"}
                          </span>
                          <strong className="text-slate-900 tabular-nums">
                            ৳{lang === "bn" ? toBengaliNum(dep.minDepositBDT.toLocaleString("en-IN")) : dep.minDepositBDT.toLocaleString("en-IN")}
                          </strong>
                        </div>
                      </div>
                      <Link
                        href={`/deposits/${dep.id}`}
                        className="inline-flex items-center space-x-1.5 px-4 py-2 rounded-full bg-slate-100 hover:bg-nhfil-navy hover:text-white text-xs font-bold text-slate-800 transition-colors"
                      >
                        <span>{lang === "bn" ? "বিস্তারিত" : "Details"}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </article>
                );
              })}
            </div>
            <div className="mt-8 flex justify-end">
              <Link
                href="/deposits"
                className="inline-flex items-center space-x-2 text-xs font-bold uppercase tracking-wider text-nhfil-blue hover:text-nhfil-navy transition-colors"
              >
                <span>{lang === "bn" ? "সকল ১০টি আমানত স্কিম দেখুন" : "Explore All 10 Deposit Schemes"}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        )}

        {/* ISLAMIC / SHARIAH BENTO */}
        {activeTab === "islamic" && (
          <div>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {featuredIslamic.map((item, idx) => {
                const isSpotlight = idx === 0;
                const spanClass =
                  idx === 0
                    ? "lg:col-span-7"
                    : idx === 1
                    ? "lg:col-span-5"
                    : "lg:col-span-6";

                return (
                  <article
                    key={item.id}
                    className={`${spanClass} card-3d rounded-3xl p-6 sm:p-7 flex flex-col justify-between transition-all ${
                      isSpotlight
                        ? "bg-emerald-950 text-white shadow-[0_20px_50px_rgba(5,150,105,0.2)]"
                        : "bg-white shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_20px_40px_rgb(0,0,0,0.08)]"
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <span
                          className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                            isSpotlight
                              ? "bg-emerald-500/20 text-emerald-300"
                              : "bg-emerald-50 text-nhfil-islamic-green"
                          }`}
                        >
                          {lang === "bn" ? item.categoryNameBn || item.categoryName : item.categoryName}
                        </span>
                        <span
                          className={`text-[11px] font-semibold ${
                            isSpotlight ? "text-emerald-300" : "text-emerald-700"
                          }`}
                        >
                          {item.arabicConcept}
                        </span>
                      </div>
                      <h3
                        className={`text-lg sm:text-xl font-bold font-heading ${
                          isSpotlight ? "text-white" : "text-slate-900"
                        }`}
                      >
                        {lang === "bn" ? item.titleBn || item.title : item.title}
                      </h3>
                      <p
                        className={`text-xs sm:text-sm mt-2 leading-relaxed ${
                          isSpotlight ? "text-emerald-100/80" : "text-slate-600"
                        }`}
                      >
                        {lang === "bn" ? item.taglineBn || item.tagline : item.tagline}
                      </p>
                      <ul className="mt-4 space-y-2 pt-4 border-t border-emerald-500/20">
                        {(lang === "bn" && item.featuresBn ? item.featuresBn : item.features)
                          .slice(0, 2)
                          .map((feat, fIdx) => (
                            <li
                              key={fIdx}
                              className={`flex items-start space-x-2 text-xs ${
                                isSpotlight ? "text-emerald-100/90" : "text-slate-600"
                              }`}
                            >
                              <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                              <span>{feat}</span>
                            </li>
                          ))}
                      </ul>
                    </div>
                    <div className="mt-6">
                      <Link
                        href="/islamic"
                        className={`inline-flex items-center space-x-2 px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-colors ${
                          isSpotlight
                            ? "bg-emerald-400 hover:bg-emerald-300 text-slate-950"
                            : "bg-emerald-50 hover:bg-nhfil-islamic-green hover:text-white text-nhfil-islamic-green"
                        }`}
                      >
                        <span>{lang === "bn" ? "ইসলামিক উইং দেখুন" : "Explore Islamic Wing"}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </article>
                );
              })}
            </div>
            <div className="mt-8 flex justify-end">
              <Link
                href="/islamic"
                className="inline-flex items-center space-x-2 text-xs font-bold uppercase tracking-wider text-nhfil-islamic-green hover:text-nhfil-navy transition-colors"
              >
                <span>{lang === "bn" ? "সম্পূর্ণ ইসলামিক ব্যাংকিং উইং" : "Visit Full Islamic Banking Wing"}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
