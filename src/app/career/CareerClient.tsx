"use client";

import React from "react";
import Link from "next/link";
import {
  Briefcase,
  Users,
  TrendingUp,
  Heart,
  GraduationCap,
  ShieldCheck,
  ChevronRight,
  ArrowRight,
  Building
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export default function CareerClient() {
  const { lang } = useLanguage();

  const benefits = [
    {
      icon: <TrendingUp className="w-5 h-5 text-emerald-500" />,
      title: lang === "bn" ? "দক্ষতার স্বীকৃতি" : "Performance Recognition",
      desc:
        lang === "bn"
          ? "যোগ্যতাভিত্তিক মূল্যায়ন, বার্ষিক প্রণোদনা বোনাস এবং স্বচ্ছ পদোন্নতি ব্যবস্থা।"
          : "Meritocratic appraisals, annual incentive bonuses, and transparent promotions.",
    },
    {
      icon: <GraduationCap className="w-5 h-5 text-nhfil-blue" />,
      title: lang === "bn" ? "নিরবচ্ছিন্ন পেশাগত প্রশিক্ষণ" : "Continuous Professional Training",
      desc:
        lang === "bn"
          ? "বিআইবিএম, বিএবি-তে স্পনসরকৃত সার্টিফিকেশন ও নেতৃত্ব উন্নয়ন প্রশিক্ষণ।"
          : "Sponsored certifications with BIBM, BAB, and leadership management development.",
    },
    {
      icon: <Heart className="w-5 h-5 text-rose-500" />,
      title: lang === "bn" ? "স্বাস্থ্যসেবা ও জীবন বীমা" : "Healthcare & Life Insurance",
      desc:
        lang === "bn"
          ? "বিস্তৃত হাসপাতাল চিকিৎসা কাভারেজ, বহির্বিভাগ সুবিধা এবং পারিবারিক স্বাস্থ্য বীমা।"
          : "Comprehensive hospitalization cover, outpatient benefits, and family medical coverage.",
    },
    {
      icon: <ShieldCheck className="w-5 h-5 text-amber-500" />,
      title: lang === "bn" ? "অবসরকালীন আর্থিক নিরাপত্তা" : "Retirement Security",
      desc:
        lang === "bn"
          ? "স্বীকৃত কন্ট্রিবিউটরি প্রভিডেন্ট ফান্ড (CPF), গ্র্যাচুইটি স্কিম এবং কল্যাণ তহবিল।"
          : "Recognized Contributory Provident Fund (CPF), Gratuity scheme, and welfare funds.",
    },
    {
      icon: <Building className="w-5 h-5 text-sky-500" />,
      title: lang === "bn" ? "কর্মী গৃহঋণ ও যানবাহন সুবিধা" : "Staff Housing & Loan Facilities",
      desc:
        lang === "bn"
          ? "যোগ্য কর্মীদের জন্য স্বল্প সুদে স্টাফ হোম লোন ও কার ফাইন্যান্সিং স্কিম।"
          : "Subsidized staff home loans and car financing schemes for eligible employees.",
    },
    {
      icon: <Users className="w-5 h-5 text-indigo-500" />,
      title: lang === "bn" ? "সহযোগিতামূলক কর্মপরিবেশ" : "Collaborative Work Culture",
      desc:
        lang === "bn"
          ? "নৈতিক, বন্ধুত্বপূর্ণ কর্মপরিবেশ যা কর্ম-জীবনের ভারসাম্য ও সুস্থতাকে সম্মান করে।"
          : "An ethical, collegial atmosphere that respects work-life harmony and personal well-being.",
    },
  ];

  const careerTracks = [
    {
      track: lang === "bn" ? "রিটেইল মর্টগেজ ও ক্রেডিট মূল্যায়ন" : "Retail Mortgage & Credit Appraisal",
      roles:
        lang === "bn"
          ? "রিলেশনশিপ ম্যানেজার, ক্রেডিট অ্যানালিস্ট, প্রপার্টি ভ্যালুয়্যার, ব্রাঞ্চ ম্যানেজার"
          : "Relationship Managers, Credit Analysts, Property Appraisers, Branch Managers",
    },
    {
      track: lang === "bn" ? "ইসলামিক ফাইন্যান্সিং বিভাগ" : "Islamic Financing Division",
      roles:
        lang === "bn"
          ? "মুদারাবা পণ্য বিশেষজ্ঞ, শরীয়াহ কমপ্লায়েন্স অফিসার, মুরাবাহা ম্যানেজার"
          : "Mudaraba Product Specialists, Shariah Compliance Officers, Murabaha Managers",
    },
    {
      track: lang === "bn" ? "এসএমই ও কর্পোরেট ফাইন্যান্স" : "SME & Corporate Finance",
      roles:
        lang === "bn"
          ? "কর্পোরেট রিলেশনশিপ ম্যানেজার, ফাইন্যান্সিয়াল অ্যানালিস্ট, প্রজেক্ট ইভ্যালুয়েটর"
          : "Corporate Relationship Managers, Financial Analysts, Project Evaluators",
    },
    {
      track: lang === "bn" ? "প্রযুক্তি ও ডিজিটাল অপারেশনস" : "Technology & Digital Operations",
      roles:
        lang === "bn"
          ? "কোর ব্যাংকিং বিশেষজ্ঞ, সাইবার নিরাপত্তা বিশ্লেষক, সিস্টেমস ইঞ্জিনিয়ার"
          : "Core Banking Specialists, Cybersecurity Analysts, Systems Engineers",
    },
  ];

  return (
    <div className="py-12 bg-slate-50 min-h-screen">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 space-y-12">
        {/* Breadcrumb */}
        <div className="flex items-center space-x-2 text-xs text-slate-500">
          <Link href="/" className="hover:text-nhfil-blue">
            {lang === "bn" ? "হোম" : "Home"}
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
          <span className="font-semibold text-slate-800">
            {lang === "bn" ? "ক্যারিয়ার" : "Careers"}
          </span>
        </div>

        {/* Hero */}
        <div className="relative rounded-3xl overflow-hidden bg-nhfil-navy text-white p-8 sm:p-14 shadow-xl">
          <div className="relative z-10 max-w-2xl space-y-4">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-nhfil-blue/20 text-nhfil-blue-200 text-xs font-bold uppercase tracking-wider">
              <Briefcase className="w-3.5 h-3.5" />
              <span>
                {lang === "bn" ? "আমাদের প্রাতিষ্ঠানিক যাত্রায় যোগ দিন" : "Join our institutional journey"}
              </span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-black font-heading tracking-tight leading-tight">
              {lang === "bn"
                ? "গৃহায়ণ অর্থায়নে গড়ুন সম্ভাবনাময় ক্যারিয়ার"
                : "Build a Rewarding Career in Housing Finance"}
            </h1>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              {lang === "bn"
                ? "ন্যাশনাল হাউজিং ফাইন্যান্স পিএলসি-তে ২৫+ বছরের প্রাতিষ্ঠানিক আস্থার মূল চালিকাশক্তি আমাদের দক্ষ কর্মীরা। হাজারো পরিবারের নিজস্ব আবাসনের স্বপ্ন পূরণে অংশীদার হোন।"
                : "At National Housing Finance PLC, we believe our people are the driving force behind 25+ years of institutional trust. Explore a dynamic career helping thousands of families realize their homeownership dreams."}
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <Link
                href="/vacancy-announcement"
                className="px-6 py-3 bg-nhfil-blue hover:bg-nhfil-blue-600 text-white font-bold text-xs rounded-xl shadow-lg transition-all flex items-center space-x-2"
              >
                <span>{lang === "bn" ? "চলমান নিয়োগ বিজ্ঞপ্তি দেখুন" : "View Current Vacancies"}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href="mailto:career@nationalhousingbd.com"
                className="px-6 py-3 bg-white/10 hover:bg-white/20 text-white font-bold text-xs rounded-xl border border-white/20 transition-all"
              >
                {lang === "bn" ? "জীবনবৃত্তান্ত পাঠান (জেনারেল পুল)" : "Drop Resume (General Pool)"}
              </a>
            </div>
          </div>
        </div>

        {/* Why Work With Us (Benefits Grid) */}
        <div className="space-y-6">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 font-heading">
              {lang === "bn" ? "কেন ন্যাশনাল হাউজিংয়ে কাজ করবেন?" : "Why National Housing?"}
            </h2>
            <p className="text-xs sm:text-sm text-slate-600">
              {lang === "bn"
                ? "আমরা আকর্ষণীয় বেতন-ভাতা, সুস্পষ্ট ক্যারিয়ার অগ্রগতি এবং সর্বোচ্চ ব্যবসায়িক নৈতিকতাসম্পন্ন কর্মপরিবেশ প্রদান করি।"
                : "We offer comprehensive compensation packages, clear growth trajectories, and an environment rooted in the highest business ethics."}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {benefits.map((b, idx) => (
              <div
                key={idx}
                className="p-6 bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-card transition-all space-y-2.5"
              >
                <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center">
                  {b.icon}
                </div>
                <h3 className="font-bold text-slate-900 text-sm">{b.title}</h3>
                <p className="text-xs text-slate-500 leading-relaxed">{b.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Career Growth Tracks */}
        <div className="bg-white rounded-3xl p-8 sm:p-10 border border-slate-200 shadow-card space-y-6">
          <h2 className="text-xl font-bold text-slate-900 font-heading">
            {lang === "bn" ? "মূল পেশাগত ক্যারিয়ার ধাপসমূহ" : "Core Professional Career Tracks"}
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {careerTracks.map((trk, idx) => (
              <div key={idx} className="p-5 rounded-2xl bg-slate-50 border border-slate-100 space-y-1.5">
                <span className="text-xs font-bold text-nhfil-blue uppercase tracking-wider">
                  {lang === "bn" ? `বিভাগ ০${idx + 1}` : `Track 0${idx + 1}`}
                </span>
                <h3 className="font-bold text-slate-900 text-sm">{trk.track}</h3>
                <p className="text-xs text-slate-500">{trk.roles}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Vacancies Banner */}
        <div className="p-8 rounded-3xl bg-slate-100 border border-slate-200 flex flex-col sm:flex-row justify-between items-center gap-4 text-center sm:text-left">
          <div className="space-y-1">
            <h3 className="font-bold text-base text-slate-900 font-heading">
              {lang === "bn"
                ? "আপনার ক্যারিয়ারের পরবর্তী ধাপ নিতে প্রস্তুত?"
                : "Ready to take the next step in your career?"}
            </h3>
            <p className="text-xs text-slate-600">
              {lang === "bn"
                ? "শাখা ও প্রধান কার্যালয়ের বিভিন্ন বিভাগে চলমান নিয়োগ বিজ্ঞপ্তি দেখুন।"
                : "Check our active job openings across branch and corporate departments."}
            </p>
          </div>
          <Link
            href="/vacancy-announcement"
            className="px-6 py-3 bg-nhfil-navy hover:bg-nhfil-blue text-white font-bold text-xs rounded-xl transition-colors shrink-0 shadow-md"
          >
            {lang === "bn" ? "চলমান পদসমূহ দেখুন →" : "Explore Active Openings →"}
          </Link>
        </div>
      </div>
    </div>
  );
}
