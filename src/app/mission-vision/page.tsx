"use client";

import React from "react";
import Link from "next/link";
import {
  Compass,
  Target,
  CheckCircle2,
  ChevronRight,
  Sparkles
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export default function MissionVisionPage() {
  const { lang } = useLanguage();

  const missionPoints =
    lang === "bn"
      ? [
          "জাতি, ধর্ম ও লিঙ্গ নির্বিশেষে সকলের জন্য সমান গৃহায়ণ অর্থায়ন সেবা নিশ্চিত করা।",
          "সর্বাধুনিক প্রযুক্তির ব্যবহারে গ্রাহকের সন্তুষ্টি অর্জনে দ্রুততম সেবা প্রদান করা।",
          "বাজারের চাহিদা অনুযায়ী প্রতিযোগিতামূলক মূল্যে উদ্ভাবনী আর্থিক পণ্য তৈরি করা।",
          "দক্ষ, অনুপ্রাণিত ও সন্তুষ্ট কর্মীবাহিনীর সমন্বয়ে একটি উচ্চমানের টিম গঠন করা।",
          "শেয়ারহোল্ডারদের ইক্যুইটির ওপর ধারাবাহিক ও স্থিতিশীল মুনাফা নিশ্চিত করা।",
        ]
      : [
          "Equal Housing Lender to all, irrespective of caste, creed, and sex.",
          "Offer quickest service to the satisfaction of customer with the latest technology.",
          "Create innovative products to cater to the market needs at competitive price.",
          "Form a high quality team of satisfied and motivated employees.",
          "Ensure a steady return on shareholders' equity.",
        ];

  const coreValues = [
    {
      title: lang === "bn" ? "সর্বোচ্চ ব্যবসায়িক নৈতিকতা" : "Highest Business Ethics",
      desc:
        lang === "bn"
          ? "সকল কার্যক্রমে আপসহীন সততা, স্বচ্ছতা এবং বিধিবদ্ধ নিয়ম-কানুনের কঠোর পরিপালন।"
          : "Uncompromising integrity, transparency, and strict statutory compliance in all dealings.",
    },
    {
      title: lang === "bn" ? "গ্রাহককেন্দ্রিক সেবা" : "Customer Centricity",
      desc:
        lang === "bn"
          ? "গ্রাহকের প্রয়োজন মনোযোগ দিয়ে শোনা, বোঝা এবং পরিবারের স্থিতিশীলতার উপযোগী সমাধান প্রদান।"
          : "Listening, understanding, and delivering financial solutions that empower family stability.",
    },
    {
      title: lang === "bn" ? "সামাজিক প্রভাব ও অন্তর্ভুক্তি" : "Social Impact & Inclusion",
      desc:
        lang === "bn"
          ? "গৃহমালিকানার সুযোগ সম্প্রসারণ এবং নারী ও কুটির শিল্প উদ্যোক্তাদের সহায়তা প্রদান।"
          : "Broadening homeownership opportunities and supporting women and cottage entrepreneurs.",
    },
    {
      title: lang === "bn" ? "প্রযুক্তিগত উৎকর্ষ" : "Technological Excellence",
      desc:
        lang === "bn"
          ? "আধুনিক ডিজিটাল টুল, দ্রুত নথি যাচাই এবং তাৎক্ষণিক গ্রাহক সেবা নিশ্চিত করা।"
          : "Modern digital tools, streamlined document appraisal, and prompt client service.",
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
          <Link href="/company-profile" className="hover:text-nhfil-blue">
            {lang === "bn" ? "আমাদের সম্পর্কে" : "About Us"}
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
          <span className="font-semibold text-slate-800">
            {lang === "bn" ? "লক্ষ্য ও উদ্দেশ্য" : "Mission & Vision"}
          </span>
        </div>

        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-nhfil-blue/10 text-nhfil-blue text-xs font-bold uppercase tracking-wider">
            <Compass className="w-4 h-4" />
            <span>{lang === "bn" ? "মূল নীতিমালা" : "Guiding Principles"}</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight font-heading">
            {lang === "bn" ? "ভিশন, মিশন ও মূল মূল্যবোধ" : "Vision, Mission & Core Values"}
          </h1>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            {lang === "bn"
              ? "জাতির প্রতি ন্যাশনাল হাউজিং ফাইন্যান্স পিএলসি-এর অঙ্গীকারকে রূপদানকারী চিরন্তন নৈতিক দর্শন।"
              : "The enduring ethical philosophy shaping National Housing Finance PLC's commitment to the nation."}
          </p>
        </div>

        {/* Vision Section */}
        <div className="bg-gradient-to-r from-nhfil-navy via-nhfil-navy-light to-nhfil-blue rounded-3xl p-8 sm:p-12 text-white shadow-xl space-y-4">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-white/10 text-white text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>{lang === "bn" ? "আমাদের প্রাতিষ্ঠানিক ভিশন" : "Our Corporate Vision"}</span>
          </div>
          <blockquote className="text-xl sm:text-2xl font-bold font-heading leading-relaxed italic text-white/95">
            {lang === "bn"
              ? "“সর্বোচ্চ ব্যবসায়িক নৈতিকতার মানদণ্ড বজায় রেখে কর্পোরেট সামাজিক দায়বদ্ধতার মাধ্যমে সামাজিক উন্নয়নে অবদান রাখা একটি আদর্শ আর্থিক প্রতিষ্ঠানে পরিণত হওয়া—যাতে সমাজের সামগ্রিক সম্পদ ও সমৃদ্ধিতে মূল্য সংযোজন ঘটে।”"
              : "“To be a role-model financial institution with corporate social responsibility contributing to social growth through maintaining the highest standard of business ethics. In doing so, the company would add value to the wealth of the society.”"}
          </blockquote>
        </div>

        {/* Mission Section */}
        <div className="bg-white rounded-3xl p-8 sm:p-12 border border-slate-200 shadow-card space-y-6">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 text-xs font-bold uppercase tracking-wider">
            <Target className="w-3.5 h-3.5 text-emerald-600" />
            <span>{lang === "bn" ? "আমাদের মিশন" : "Our Mission"}</span>
          </div>

          <h2 className="text-2xl font-bold text-slate-900 font-heading">
            {lang === "bn" ? "পাঁচটি কৌশলগত অঙ্গীকার" : "Five Strategic Commitments"}
          </h2>

          <div className="space-y-4">
            {missionPoints.map((point, idx) => (
              <div
                key={idx}
                className="p-4 rounded-2xl bg-slate-50 border border-slate-100 flex items-start space-x-3.5 text-sm sm:text-base text-slate-800 font-medium"
              >
                <div className="w-7 h-7 rounded-xl bg-nhfil-blue/10 flex items-center justify-center text-nhfil-blue font-bold text-xs shrink-0 mt-0.5">
                  0{idx + 1}
                </div>
                <span>{point}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Core Values Grid */}
        <div className="space-y-6">
          <h2 className="text-2xl font-bold text-slate-900 font-heading text-center">
            {lang === "bn" ? "আমাদের মূল মূল্যবোধ" : "Our Core Values"}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {coreValues.map((v, idx) => (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm hover:shadow-md transition-shadow space-y-2"
              >
                <h3 className="text-base font-bold text-slate-900 flex items-center space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                  <span>{v.title}</span>
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {v.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
