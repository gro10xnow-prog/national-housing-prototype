"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Building2, MapPin, ChevronDown, ChevronRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export default function Footer() {
  const { lang, strings } = useLanguage();
  const pathname = usePathname();
  const [openCol, setOpenCol] = useState<string | null>(null);
  const [officesOpen, setOfficesOpen] = useState(false);

  if (pathname?.startsWith("/admin")) return null;

  const columns = [
    {
      id: "loans",
      title: strings.footer.colLoans,
      links: [
        { label: lang === "bn" ? "ফ্ল্যাট ক্রয় ঋণ" : "Flat Purchase Loan", href: "/loans/5" },
        { label: lang === "bn" ? "স্ব-নির্মাণ ঋণ" : "Self Construction", href: "/loans/11" },
        { label: lang === "bn" ? "প্রবাসী (এনআরবি) গৃহঋণ" : "NRB Home Financing", href: "/loans/13" },
        { label: lang === "bn" ? "স্বনির্ভর এসএমই ঋণ" : "SONIRVOR SME", href: "/loans/21" },
        { label: lang === "bn" ? "সকল ১৭টি ঋণ সুবিধা" : "All 17 Loan Products", href: "/loans" },
      ],
    },
    {
      id: "deposits",
      title: strings.footer.colDeposits,
      links: [
        { label: lang === "bn" ? "কোটিপতি স্কিম" : "Kotipoti Scheme", href: "/deposits/10" },
        { label: lang === "bn" ? "মিলিয়নেয়ার স্কিম" : "Millionaire Scheme", href: "/deposits/9" },
        { label: lang === "bn" ? "মেয়াদী আমানত (টিডিআর)" : "Term Deposit (TDR)", href: "/deposits/6" },
        { label: lang === "bn" ? "মাসিক সঞ্চয় (এমএসএস)" : "Monthly Savings (MSS)", href: "/deposits/7" },
        { label: lang === "bn" ? "সকল আমানত স্কিম" : "All Deposit Schemes", href: "/deposits" },
      ],
    },
    {
      id: "islamic",
      title: strings.footer.colIslamic,
      links: [
        { label: lang === "bn" ? "ইসলামিক উইং পরিচিতি" : "Islamic Wing Overview", href: "/islamic" },
        { label: lang === "bn" ? "মুদারাবা আমানত" : "Mudaraba Deposits", href: "/islamic#deposits" },
        { label: lang === "bn" ? "এইচপিএসএম গৃহ বিনিয়োগ" : "HPSM Home Financing", href: "/islamic#financing" },
        { label: lang === "bn" ? "শরীয়াহ সুপারভাইজরি বোর্ড" : "Shariah Board", href: "/islamic#shariah" },
      ],
    },
    {
      id: "governance",
      title: strings.footer.colGovernance,
      links: [
        { label: lang === "bn" ? "পরিচালনা পর্ষদ" : "Board of Directors", href: "/board-of-directors" },
        { label: lang === "bn" ? "বিনিয়োগকারী সম্পর্ক" : "Investor Relations", href: "/investor-relations" },
        { label: lang === "bn" ? "নোটিশ বোর্ড" : "Official Notice Board", href: "/notice-board" },
        { label: lang === "bn" ? "সিটিজেন চার্টার" : "Citizen's Charter", href: "/citizen-charter" },
        { label: lang === "bn" ? "আবেদন ট্র্যাকিং" : "Track Application", href: "/track-application" },
      ],
    },
  ];

  return (
    <footer className="relative overflow-hidden bg-[#040B16] text-slate-300 pt-12 pb-8 border-t border-white/10">
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 right-0 w-full h-10 text-[#009fe1]/20"
        viewBox="0 0 1440 40"
        preserveAspectRatio="none"
        fill="none"
      >
        <path d="M0 38 L360 4 L720 38 L1080 4 L1440 38" stroke="currentColor" strokeWidth="1.2" />
      </svg>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
        {/* Top Row: Compact Brand + 4 Airy Desktop / Collapsible Mobile Columns */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-8 border-b border-white/10">
          <div className="lg:col-span-4 space-y-3">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-white rounded-xl inline-block shrink-0 shadow-sm">
                <img
                  src="/assets/nhf-logo-full.png"
                  alt="National Housing Finance PLC"
                  className="h-9 w-auto object-contain"
                />
              </div>
              <div>
                <h3 className="text-base font-black text-white tracking-tight">
                  NATIONAL HOUSING
                </h3>
                <p className="text-[11px] text-nhfil-blue font-semibold uppercase tracking-wider">
                  Finance PLC &bull; NHFIL
                </p>
              </div>
            </div>

            <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
              {lang === "bn"
                ? strings.footer.brandTagline
                : "Specialized NBFI incorporated in 1998, licensed by Bangladesh Bank under the Financial Institutions Act 1993, listed on DSE & CSE."}
            </p>
          </div>

          <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-4 gap-3 md:gap-6">
            {columns.map((col) => {
              const isOpen = openCol === col.id;
              return (
                <div key={col.id} className="border-b border-white/10 md:border-b-0 pb-2 md:pb-0">
                  <button
                    type="button"
                    onClick={() => setOpenCol(isOpen ? null : col.id)}
                    aria-expanded={isOpen}
                    className="w-full flex items-center justify-between text-xs font-bold uppercase tracking-wider text-white py-2 md:py-0 md:mb-3 md:cursor-default"
                  >
                    <span>{col.title}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-slate-400 md:hidden transition-transform ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  <ul className={`space-y-1.5 text-xs ${isOpen ? "block pt-1 pb-2" : "hidden md:block"}`}>
                    {col.links.map((lk) => (
                      <li key={lk.href + lk.label}>
                        <Link href={lk.href} className="text-slate-400 hover:text-nhfil-blue transition-colors">
                          {lk.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>

        {/* Single-Line Expandable Corporate HQ, Registered Office & 9 Branches Drawer */}
        <div className="bg-white/5 rounded-2xl px-4 py-3 border border-white/10">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => setOfficesOpen(!officesOpen)}
              aria-expanded={officesOpen}
              className="flex items-center space-x-2 text-xs font-bold text-white hover:text-sky-300 transition-colors"
            >
              <Building2 className="w-4 h-4 text-nhfil-blue shrink-0" />
              <span>
                {lang === "bn"
                  ? "কর্পোরেট হেড অফিস, নিবন্ধিত অফিস ও ৯টি শাখা নেটওয়ার্ক"
                  : "Corporate HQ, Registered Office & 9 Branches"}
              </span>
              <ChevronDown
                className={`w-4 h-4 transition-transform ${officesOpen ? "rotate-180" : ""}`}
              />
            </button>

            <Link
              href="/location"
              className="inline-flex items-center space-x-1 text-xs font-bold text-nhfil-blue hover:text-sky-300 transition-colors"
            >
              <MapPin className="w-3.5 h-3.5" />
              <span>{lang === "bn" ? "সকল শাখা দেখুন" : "Branch Locator"}</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {officesOpen && (
            <div className="mt-4 pt-4 border-t border-white/10 grid grid-cols-1 md:grid-cols-3 gap-5 text-xs text-slate-400">
              <div>
                <p className="font-bold text-white mb-1">{lang === "bn" ? "কর্পোরেট প্রধান কার্যালয়" : "Corporate Head Office"}</p>
                <p>{lang === "bn" ? "কনকর্ড বখশ টাওয়ার (৮ম তলা), প্লট ১১-এ, রোড ৪৮, গুলশান-২, ঢাকা-১২১২" : "Concord Baksh Tower (7th floor), Plot 11-A, Road 48, Block CWN(A), Gulshan-2, Dhaka-1212"}</p>
                <p className="text-nhfil-blue mt-1">{lang === "bn" ? "হটলাইন: +৮৮ ০৯৬০৯ ২০০৫৫৫" : "Hotline: +88 09609 200555"} &bull; info@nationalhousingbd.com</p>
              </div>
              <div>
                <p className="font-bold text-white mb-1">{lang === "bn" ? "নিবন্ধিত প্রধান কার্যালয়" : "Registered Head Office"}</p>
                <p>{lang === "bn" ? "ন্যাশনাল প্লাজা (৭ম ও ৮ম তলা), ১০৯ বীর উত্তম সি.আর. দত্ত রোড, ঢাকা-১২০৫" : "National Plaza (7th & 8th floor), 109 Bir Uttam C.R. Dutta Road, Dhaka-1205"}</p>
                <p className="mt-1">{lang === "bn" ? "টেলিফোন: +৮৮ ০২ ৯৬৭০৬১২-৪" : "Tel: +88 02 9670612-4"}</p>
              </div>
              <div>
                <p className="font-bold text-white mb-1">{lang === "bn" ? "সারাদেশে ৯টি শাখা" : "Nationwide Branches (9)"}</p>
                <p>{lang === "bn" ? "ঢাকা (প্রিন্সিপাল, গুলশান, মতিঝিল), চট্টগ্রাম, গাজীপুর, বগুড়া, রংপুর, রাজশাহী এবং ফেনী।" : "Dhaka (Principal, Gulshan, Motijheel), Chattogram, Gazipur, Bogura, Rangpur, Rajshahi, and Feni."}</p>
              </div>
            </div>
          )}
        </div>

        {/* Bottom Legal & Admin Row */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-500">
          <p>
            &copy; {new Date().getFullYear()}{" "}
            {lang === "bn" ? strings.footer.rightsReserved : "National Housing Finance PLC. All rights reserved."}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-5 text-[11px]">
            <Link href="/investor-relations" className="hover:text-slate-300">
              {lang === "bn" ? "নিয়ন্ত্রক প্রকাশনা" : "Regulatory Disclosures"}
            </Link>
            <Link href="/citizen-charter" className="hover:text-slate-300">
              {lang === "bn" ? "সিটিজেন চার্টার" : "Citizen Charter"}
            </Link>
            <Link href="/contact-us#complain" className="hover:text-slate-300">
              {lang === "bn" ? "গ্রাহক অধিকার" : "Customer Rights"}
            </Link>
            <Link href="/calculator" className="hover:text-slate-300">
              {lang === "bn" ? "ইএমআই ক্যালকুলেটর" : "EMI Calculator"}
            </Link>
            <Link href="/admin" className="hover:text-slate-300">
              {lang === "bn" ? "কনটেন্ট অ্যাডমিন" : "Content Admin"}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
