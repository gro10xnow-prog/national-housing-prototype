"use client";

import React from "react";
import Link from "next/link";
import { Heart, Users, GraduationCap, Leaf, ChevronRight, Award } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export default function CsrClient() {
  const { lang } = useLanguage();

  const pillars = [
    {
      icon: <GraduationCap className="w-6 h-6 text-nhfil-blue" />,
      title: lang === "bn" ? "শিক্ষা ও তরুণদের উন্নয়ন" : "Education & Youth Upliftment",
      desc:
        lang === "bn"
          ? "পাবলিক বিশ্ববিদ্যালয়ের অসচ্ছল মেধাবী শিক্ষার্থীদের বৃত্তি প্রদান এবং মফস্বল কলেজে আর্থিক সাক্ষরতা কর্মশালা আয়োজন।"
          : "Merit-based scholarships for underprivileged students in public universities and financial literacy workshops in suburban colleges.",
    },
    {
      icon: <Heart className="w-6 h-6 text-rose-500" />,
      title: lang === "bn" ? "স্বাস্থ্যসেবা ও দুর্যোগ ত্রাণ" : "Healthcare & Disaster Relief",
      desc:
        lang === "bn"
          ? "বন্যা ও প্রাকৃতিক দুর্যোগে জরুরি সহায়তা, উত্তরাঞ্চলে শীতবস্ত্র বিতরণ এবং বিশেষায়িত হাসপাতালে অনুদান প্রদান।"
          : "Direct emergency assistance during natural floods, winter cold-wave relief distribution in northern districts, and contribution to specialized hospital wings.",
    },
    {
      icon: <Users className="w-6 h-6 text-amber-500" />,
      title: lang === "bn" ? "নারী ও ক্ষুদ্র উদ্যোক্তা ক্ষমতায়ন" : "Women & Micro-Enterprise Empowerment",
      desc:
        lang === "bn"
          ? "গ্রামীণ তাঁতি ও নারী কারুশিল্পীদের জন্য বিশেষায়িত আর্থিক পরামর্শ এবং ক্ষুদ্র-এসএমই উদ্যোগে সিড সহায়তা প্রদান।"
          : "Providing subsidized financial advisory and seed assistance to female artisans and rural weavers through community micro-SME programs.",
    },
    {
      icon: <Leaf className="w-6 h-6 text-emerald-500" />,
      title: lang === "bn" ? "সবুজ ও টেকসই আবাসন" : "Green & Sustainable Housing",
      desc:
        lang === "bn"
          ? "সৌরবিদ্যুৎচালিত ছাদ-সম্বলিত আবাসন প্রকল্প, পরিবেশবান্ধব নির্মাণ সামগ্রী এবং আবাসিক এলাকায় বৃক্ষরোপণ কর্মসূচি উৎসাহিতকরণ।"
          : "Promoting solar-rooftop housing developments, energy-efficient building materials, and urban tree plantation drives across residential societies.",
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
            {lang === "bn" ? "সিএসআর কার্যক্রম" : "CSR Initiatives"}
          </span>
        </div>

        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-rose-50 text-rose-700 text-xs font-bold uppercase tracking-wider">
            <Heart className="w-4 h-4 text-rose-500" />
            <span>
              {lang === "bn" ? "সামাজিক ও মানবিক প্রভাব" : "Community & Social Impact"}
            </span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight font-heading">
            {lang === "bn" ? "কর্পোরেট সামাজিক দায়বদ্ধতা (CSR)" : "Corporate Social Responsibility"}
          </h1>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            {lang === "bn"
              ? "শুধু গৃহ নির্মাণ নয়—সারাদেশের পিছিয়ে পড়া জনগোষ্ঠীর ক্ষমতায়ন ও টেকসই সামাজিক মূল্য সৃষ্টিতে এনএইচএফআইএল নিবেদিত।"
              : "Building homes is only part of our duty. NHFIL is deeply dedicated to creating lasting social value and empowering vulnerable communities across Bangladesh."}
          </p>
        </div>

        {/* CSR Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {pillars.map((p, idx) => (
            <div
              key={idx}
              className="bg-white rounded-3xl p-8 border border-slate-200 shadow-card hover:shadow-card-hover transition-all space-y-4"
            >
              <div className="w-12 h-12 rounded-2xl bg-slate-50 flex items-center justify-center">
                {p.icon}
              </div>
              <h3 className="text-lg font-bold text-slate-900 font-heading">{p.title}</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{p.desc}</p>
            </div>
          ))}
        </div>

        {/* Highlight Story */}
        <div className="bg-gradient-to-r from-nhfil-navy via-nhfil-navy-light to-nhfil-blue rounded-3xl p-8 sm:p-12 text-white shadow-xl space-y-4">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-white/10 text-white text-xs font-bold uppercase tracking-wider">
            <Award className="w-3.5 h-3.5 text-amber-400" />
            <span>{lang === "bn" ? "শীতকালীন ত্রাণ কর্মসূচি ২০২৬" : "Winter Relief Drive 2026"}</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold font-heading">
            {lang === "bn"
              ? "উত্তরাঞ্চলের ২,৫০০+ পরিবারের পাশে উষ্ণতার ছোঁয়া"
              : "Warmth for Northern Bangladesh: 2,500+ Families Reached"}
          </h2>
          <p className="text-xs sm:text-sm text-slate-200 max-w-2xl leading-relaxed">
            {lang === "bn"
              ? "রংপুর, কুড়িগ্রাম ও বগুড়ার স্থানীয় প্রশাসনের সহযোগিতায় তিস্তা অববাহিকার শীতার্ত ও অসহায় পরিবারের মাঝে এনএইচএফআইএল সরাসরি মানসম্মত কম্বল ও শীতবস্ত্র বিতরণ করেছে।"
              : "In collaboration with local community administrations in Rangpur, Kurigram, and Bogura, NHFIL distributed quality blankets and essential warm wear directly to destitute families living near the Teesta river basins."}
          </p>
        </div>

        {/* Back Link */}
        <div className="text-center pt-4">
          <Link
            href="/company-profile"
            className="inline-flex items-center space-x-2 text-xs font-bold text-nhfil-blue hover:underline uppercase tracking-wider"
          >
            <span>
              {lang === "bn"
                ? "আমাদের প্রাতিষ্ঠানিক ঐতিহ্য সম্পর্কে আরও জানুন →"
                : "Learn more about our Corporate Heritage →"}
            </span>
          </Link>
        </div>
      </div>
    </div>
  );
}
