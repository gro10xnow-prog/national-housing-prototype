"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Calculator, CheckCircle2, ShieldCheck, Award, Sparkles } from "lucide-react";
import Hero3DShowcase from "./Hero3DShowcase";
import { useLanguage } from "@/context/LanguageContext";

export default function HeroSlider() {
  const { lang } = useLanguage();

  return (
    <section className="relative overflow-hidden bg-[#040B16] min-h-[84vh] flex items-center pb-14 lg:pb-20">
      {/* Self-Hosted Twilight Dhaka Architectural Backdrop */}
      <div className="absolute inset-0 z-0">
        <img
          src="/images/dhaka-apartment-dusk.jpg"
          alt="Dhaka Residential Architecture at Dusk"
          className="w-full h-full object-cover opacity-25 scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#040B16] via-[#040B16]/90 to-[#040B16]/70" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(0,159,225,0.24),transparent_58%)]" />
      </div>

      {/* Subtle NHFIL Roofline SVG Contour Motif */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 right-0 w-full h-24 text-[#009fe1]/15 z-0"
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        fill="none"
      >
        <path d="M0 110 L360 32 L720 110 L1080 32 L1440 110" stroke="currentColor" strokeWidth="1.5" />
      </svg>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 pt-12 lg:pt-16 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Content: Loan-First Dhaka Home-Loan Moment */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md text-white text-xs font-semibold">
              <Award className="w-3.5 h-3.5 text-emerald-400" />
              <span>
                {lang === "bn"
                  ? "বিশেষায়িত গৃহঋণ প্রতিষ্ঠান · ১৯৯৮ থেকে"
                  : "Specialized Home Loan Institution · Est. 1998"}
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-[1.06] font-heading">
              {lang === "bn"
                ? "আপনার স্বপ্নের আবাসন বাস্তবায়ন করুন"
                : "Finance Your Dream Home in Bangladesh"}
            </h1>

            <p className="text-base sm:text-lg text-slate-300 max-w-xl leading-relaxed">
              {lang === "bn"
                ? "ঢাকা ও সারাদেশে ফ্ল্যাট ক্রয় এবং বাড়ি নির্মাণে ৭০% পর্যন্ত গৃহঋণ, ২০ বছর পর্যন্ত মেয়াদ ও দ্রুততম শাখা অনুমোদন।"
                : "Up to 70% financing for apartments and home construction across Dhaka and nationwide — customized 20-year tenures and fast branch approval."}
            </p>

            {/* Unified Single-Accent (#009fe1) CTAs */}
            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <Link
                href="/apply"
                className="px-6 py-3.5 rounded-full bg-[#009fe1] hover:bg-sky-400 text-white font-bold text-sm shadow-[0_12px_32px_rgba(0,159,225,0.35)] transition-all flex items-center space-x-2 group"
              >
                <Sparkles className="w-4 h-4" />
                <span>{lang === "bn" ? "৬০ সেকেন্ডে প্রাক-যোগ্যতা" : "Pre-Qualify in 60s"}</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>

              <Link
                href="/calculator"
                className="px-6 py-3.5 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 text-white font-bold text-sm transition-all flex items-center space-x-2"
              >
                <Calculator className="w-4 h-4 text-[#009fe1]" />
                <span>{lang === "bn" ? "ইএমআই হিসাব করুন" : "Calculate EMI"}</span>
              </Link>
            </div>

            {/* Trust Indicators */}
            <div className="pt-6 flex flex-wrap items-center gap-5 text-xs text-slate-300/90 border-t border-white/10">
              <div className="flex items-center space-x-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>
                  {lang === "bn"
                    ? "বাংলাদেশ ব্যাংক লাইসেন্সপ্রাপ্ত (FI Act 1993)"
                    : "Bangladesh Bank Licensed (FI Act 1993)"}
                </span>
              </div>
              <div className="flex items-center space-x-1.5">
                <ShieldCheck className="w-4 h-4 text-[#009fe1] shrink-0" />
                <span>
                  {lang === "bn" ? "এ+ ক্রেডিট রেটিং · DSE ও CSE তালিকাভুক্ত" : "A+ Credit Rating · DSE & CSE Listed"}
                </span>
              </div>
            </div>
          </div>

          {/* Right 3D Architectural Centerpiece */}
          <div className="lg:col-span-6 w-full">
            <Hero3DShowcase />
          </div>
        </div>
      </div>
    </section>
  );
}
