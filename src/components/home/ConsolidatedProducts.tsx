"use client";

import React, { useState } from "react";
import Link from "next/link";
import { loanProducts } from "@/data/loans";
import { depositSchemes } from "@/data/deposits";
import { islamicProducts } from "@/data/islamic";
import { useLanguage } from "@/context/LanguageContext";
import SafeImage from "../ui/SafeImage";
import { Home, PiggyBank, Moon, ArrowRight, CheckCircle2, ShieldCheck } from "lucide-react";

type ProductTab = "loans" | "deposits" | "islamic";

export default function ConsolidatedProducts() {
  const { lang } = useLanguage();
  const [activeTab, setActiveTab] = useState<ProductTab>("loans");

  const featuredLoans = loanProducts.filter((p) => ["5", "11", "13", "21"].includes(p.id));
  const featuredDeposits = depositSchemes.filter((d) => ["10", "9", "6", "7"].includes(d.id));
  const featuredIslamic = islamicProducts.slice(0, 4);

  const tabs: { id: ProductTab; label: string; icon: React.ReactNode; count: string }[] = [
    {
      id: "loans",
      label: lang === "bn" ? "গৃহঋণ ও এসএমই" : "Loans & Financing",
      icon: <Home className="w-4 h-4" />,
      count: "17",
    },
    {
      id: "deposits",
      label: lang === "bn" ? "আমানত ও সঞ্চয়" : "Deposit Schemes",
      icon: <PiggyBank className="w-4 h-4" />,
      count: "10",
    },
    {
      id: "islamic",
      label: lang === "bn" ? "ইসলামিক ব্যাংকিং" : "Islamic / Shariah",
      icon: <Moon className="w-4 h-4" />,
      count: "Shariah",
    },
  ];

  return (
    <section className="py-20 bg-white border-t border-slate-100" id="products">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-nhfil-navy/5 text-nhfil-navy text-xs font-bold uppercase tracking-wider mb-3">
              <ShieldCheck className="w-3.5 h-3.5 text-nhfil-blue" />
              <span>{lang === "bn" ? "আর্থিক পণ্যসমূহ" : "Financial Solutions"}</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight font-heading">
              {lang === "bn"
                ? "ঋণ, আমানত ও শরীয়াহ ভিত্তিক সেবা"
                : "Loans, Deposits & Shariah Finance"}
            </h2>
            <p className="text-slate-600 mt-2 text-sm max-w-2xl">
              {lang === "bn"
                ? "বাংলাদেশ ব্যাংকের অনুমোদিত সুসংগঠিত গৃহঋণ, উচ্চ-মুনাফার সঞ্চয় স্কিম এবং শতভাগ হালাল ইসলামিক ব্যাংকিং।"
                : "Bangladesh Bank licensed mortgage solutions, high-yield savings schemes, and 100% Shariah-supervised Islamic products."}
            </p>
          </div>

          {/* Tab Switcher */}
          <div
            role="tablist"
            aria-label="Product Categories"
            className="inline-flex flex-wrap gap-1.5 p-1.5 rounded-2xl bg-slate-100 border border-slate-200/80 self-start lg:self-auto"
          >
            {tabs.map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center space-x-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all ${
                    active
                      ? tab.id === "islamic"
                        ? "bg-nhfil-islamic-green text-white shadow-sm"
                        : "bg-nhfil-navy text-white shadow-sm"
                      : "text-slate-600 hover:text-slate-900 hover:bg-white/60"
                  }`}
                >
                  {tab.icon}
                  <span>{tab.label}</span>
                  <span
                    className={`px-1.5 py-0.5 rounded-md text-[10px] ${
                      active ? "bg-white/20 text-white" : "bg-slate-200 text-slate-600"
                    }`}
                  >
                    {tab.count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* LOANS TAB */}
        {activeTab === "loans" && (
          <div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {featuredLoans.map((loan) => (
                <article
                  key={loan.id}
                  className="card-3d bg-slate-50/70 rounded-2xl border border-slate-200 overflow-hidden flex flex-col justify-between hover:shadow-card-hover hover:border-nhfil-blue/40 transition-all group"
                >
                  <div>
                    <div className="relative h-44 bg-slate-200 overflow-hidden">
                      <SafeImage
                        src={loan.image}
                        alt={loan.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 25vw"
                        fallbackSrc="https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=800&q=80"
                        className="object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <span className="absolute top-3 left-3 px-2.5 py-1 rounded-lg bg-nhfil-navy/90 text-white text-[10px] font-bold uppercase tracking-wider">
                        {loan.categoryName}
                      </span>
                    </div>
                    <div className="p-5">
                      <h3 className="text-base font-bold text-slate-900 font-heading group-hover:text-nhfil-blue transition-colors">
                        {loan.title}
                      </h3>
                      <p className="text-xs text-slate-500 mt-1.5 line-clamp-2 leading-relaxed">
                        {loan.tagline}
                      </p>
                      <div className="grid grid-cols-2 gap-2 mt-4 pt-3 border-t border-slate-200/80 text-xs">
                        <div>
                          <span className="text-[10px] uppercase tracking-wider text-slate-400 block">
                            Financing
                          </span>
                          <strong className="text-slate-900">Up to {loan.maxFinancingPercent}%</strong>
                        </div>
                        <div>
                          <span className="text-[10px] uppercase tracking-wider text-slate-400 block">
                            Tenure
                          </span>
                          <strong className="text-slate-900">Up to {loan.maxTenureYears} yrs</strong>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="px-5 pb-5">
                    <Link
                      href={`/loans/${loan.id}`}
                      className="w-full inline-flex items-center justify-center space-x-1.5 py-2.5 rounded-xl bg-white border border-slate-200 hover:border-nhfil-blue hover:text-nhfil-blue text-xs font-bold text-slate-800 transition-colors"
                    >
                      <span>View Loan Details</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </article>
              ))}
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

        {/* DEPOSITS TAB */}
        {activeTab === "deposits" && (
          <div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {featuredDeposits.map((dep) => (
                <article
                  key={dep.id}
                  className="card-3d bg-slate-50/70 rounded-2xl border border-slate-200 overflow-hidden flex flex-col justify-between hover:shadow-card-hover hover:border-amber-400/60 transition-all group"
                >
                  <div>
                    <div className="relative h-44 bg-slate-200 overflow-hidden">
                      <SafeImage
                        src={dep.image}
                        alt={dep.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 25vw"
                        fallbackSrc="https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?auto=format&fit=crop&w=800&q=80"
                        className="object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <span className="absolute top-3 left-3 px-2.5 py-1 rounded-lg bg-amber-500 text-slate-950 text-[10px] font-bold uppercase tracking-wider">
                        {dep.categoryName}
                      </span>
                    </div>
                    <div className="p-5">
                      <h3 className="text-base font-bold text-slate-900 font-heading group-hover:text-nhfil-blue transition-colors">
                        {dep.title}
                      </h3>
                      <p className="text-xs text-slate-500 mt-1.5 line-clamp-2 leading-relaxed">
                        {dep.tagline}
                      </p>
                      <div className="grid grid-cols-2 gap-2 mt-4 pt-3 border-t border-slate-200/80 text-xs">
                        <div>
                          <span className="text-[10px] uppercase tracking-wider text-slate-400 block">
                            Indicative Yield
                          </span>
                          <strong className="text-emerald-700">{dep.indicativeReturnRate}% p.a.</strong>
                        </div>
                        <div>
                          <span className="text-[10px] uppercase tracking-wider text-slate-400 block">
                            Min Deposit
                          </span>
                          <strong className="text-slate-900">
                            ৳{dep.minDepositBDT.toLocaleString("en-IN")}
                          </strong>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="px-5 pb-5">
                    <Link
                      href={`/deposits/${dep.id}`}
                      className="w-full inline-flex items-center justify-center space-x-1.5 py-2.5 rounded-xl bg-white border border-slate-200 hover:border-nhfil-blue hover:text-nhfil-blue text-xs font-bold text-slate-800 transition-colors"
                    >
                      <span>View Scheme Details</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </article>
              ))}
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

        {/* ISLAMIC / SHARIAH TAB */}
        {activeTab === "islamic" && (
          <div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {featuredIslamic.map((item) => (
                <article
                  key={item.id}
                  className="card-3d bg-emerald-50/40 rounded-2xl border border-emerald-200/80 p-5 flex flex-col justify-between hover:shadow-card-hover hover:border-emerald-400 transition-all group"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="px-2.5 py-1 rounded-lg bg-nhfil-islamic-green text-white text-[10px] font-bold uppercase tracking-wider">
                        {item.categoryName}
                      </span>
                      <span className="text-[11px] font-semibold text-emerald-700">
                        {item.arabicConcept}
                      </span>
                    </div>
                    <h3 className="text-base font-bold text-slate-900 font-heading group-hover:text-nhfil-islamic-green transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-xs text-slate-600 mt-1.5 line-clamp-2 leading-relaxed">
                      {item.tagline}
                    </p>
                    <ul className="mt-4 space-y-1.5 pt-3 border-t border-emerald-200/60">
                      {item.features.slice(0, 2).map((feat, idx) => (
                        <li key={idx} className="flex items-start space-x-1.5 text-[11px] text-slate-600">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                          <span className="line-clamp-2">{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="mt-5">
                    <Link
                      href="/islamic"
                      className="w-full inline-flex items-center justify-center space-x-1.5 py-2.5 rounded-xl bg-white border border-emerald-200 hover:border-nhfil-islamic-green hover:text-nhfil-islamic-green text-xs font-bold text-slate-800 transition-colors"
                    >
                      <span>Explore Islamic Wing</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </article>
              ))}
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
