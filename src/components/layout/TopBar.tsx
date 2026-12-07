"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Phone, ShieldCheck, Calculator, Newspaper } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export default function TopBar() {
  const { lang, setLang, strings } = useLanguage();
  const pathname = usePathname();
  if (pathname?.startsWith("/admin")) return null;

  return (
    <div className="bg-[#040B16] text-slate-300 text-[11px] h-8 px-4 sm:px-6 border-b border-white/10 relative z-50 flex items-center">
      <div className="max-w-7xl mx-auto w-full flex justify-between items-center gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <span className="hidden sm:inline-flex items-center space-x-1.5 text-emerald-400 font-semibold whitespace-nowrap">
            <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
            <span>{lang === "bn" ? "বাংলাদেশ ব্যাংক লাইসেন্সপ্রাপ্ত FI" : "BB Licensed FI"}</span>
          </span>
          <span className="hidden sm:inline-block h-3 w-px bg-white/15" />
          <a
            href="tel:+8809609200555"
            className="inline-flex items-center space-x-1.5 text-slate-200 hover:text-white transition-colors font-medium whitespace-nowrap"
          >
            <Phone className="w-3 h-3 text-nhfil-blue" />
            <span className="tabular-nums">{strings.topbar.hotline}</span>
          </a>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <Link
            href="/calculator"
            className="hidden md:inline-flex items-center space-x-1 hover:text-white transition-colors whitespace-nowrap"
          >
            <Calculator className="w-3 h-3 text-nhfil-blue" />
            <span>{strings.topbar.calculator}</span>
          </Link>
          <Link
            href="/notice-board"
            className="hidden md:inline-flex items-center space-x-1 hover:text-white transition-colors whitespace-nowrap"
          >
            <Newspaper className="w-3 h-3 text-nhfil-blue" />
            <span>{strings.topbar.notices}</span>
          </Link>

          <div className="flex items-center bg-white/5 rounded-full p-0.5 border border-white/10">
            <button
              type="button"
              onClick={() => setLang("en")}
              className={`px-2 py-0.5 rounded-full text-[10px] font-bold transition-all ${
                lang === "en" ? "bg-nhfil-blue text-white" : "text-slate-400 hover:text-white"
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLang("bn")}
              className={`px-2 py-0.5 rounded-full text-[10px] font-bold transition-all ${
                lang === "bn" ? "bg-nhfil-blue text-white" : "text-slate-400 hover:text-white"
              }`}
            >
              বাংলা
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
