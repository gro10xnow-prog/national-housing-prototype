"use client";

import React from "react";
import Link from "next/link";
import { directors } from "@/data/directors";
import { newsNoticesData } from "@/data/news";
import { useLanguage } from "@/context/LanguageContext";
import SafeImage from "../ui/SafeImage";
import {
  ShieldCheck,
  Award,
  Landmark,
  Users,
  Bell,
  Calendar,
  ArrowRight,
  Clock,
  Quote,
} from "lucide-react";

const sponsors: { name: string; nameBn: string; badge: string; badgeBn: string; logo?: string }[] = [
  { name: "National Life Insurance Co. Ltd.", nameBn: "ন্যাশনাল লাইফ ইন্স্যুরেন্স কো. লি.", badge: "Apex Life Insurer", badgeBn: "শীর্ষ লাইফ ইন্স্যুরেন্স", logo: "/assets/logo-national-life.png" },
  { name: "Sadharan Bima Corporation", nameBn: "সাধারণ বীমা কর্পোরেশন", badge: "State-Owned Entity", badgeBn: "রাষ্ট্রায়ত্ত প্রতিষ্ঠান", logo: "/assets/logo-sadharan-bima.jpg" },
  { name: "Reliance Insurance Ltd.", nameBn: "রিলায়েন্স ইন্স্যুরেন্স লি.", badge: "General Insurer", badgeBn: "সাধারণ বীমা", logo: "/assets/logo-reliance-insurance.jpg" },
  { name: "United Insurance Co. Ltd.", nameBn: "ইউনাইটেড ইন্স্যুরেন্স কো. লি.", badge: "Institutional Sponsor", badgeBn: "প্রাতিষ্ঠানিক উদ্যোক্তা", logo: "/assets/logo-united-insurance.jpg" },
  { name: "Eastern Insurance Co. Ltd.", nameBn: "ইস্টার্ন ইন্স্যুরেন্স কো. লি.", badge: "Founding Shareholder", badgeBn: "প্রতিষ্ঠাতা শেয়ারহোল্ডার", logo: "/assets/logo-eastern-insurance.png" },
  { name: "Bangladesh General Insurance (BGIC)", nameBn: "বাংলাদেশ জেনারেল ইন্স্যুরেন্স (বিজিআইসি)", badge: "First General Insurer", badgeBn: "প্রথম সাধারণ বীমা", logo: "/assets/logo-bgic.jpg" },
  { name: "Borak Travels (Pvt.) Ltd.", nameBn: "বোরাক ট্রাভেলস (প্রা.) লি.", badge: "Corporate Shareholder", badgeBn: "কর্পোরেট শেয়ারহোল্ডার" },
];

export default function ConsolidatedTrust() {
  const { lang } = useLanguage();
  const featuredDirectors = directors.slice(0, 4);
  const featuredNotices = newsNoticesData.slice(0, 3);

  const metrics = [
    {
      icon: <Clock className="w-5 h-5 text-nhfil-blue" />,
      title: lang === "bn" ? "২৫+ বছরের ঐতিহ্য" : "25+ Years Heritage",
      desc: lang === "bn" ? "১৯৯৮ থেকে আবাসন অর্থায়ন" : "Pioneering housing finance since 1998",
    },
    {
      icon: <ShieldCheck className="w-5 h-5 text-emerald-600" />,
      title: lang === "bn" ? "বাংলাদেশ ব্যাংক লাইসেন্স" : "Bangladesh Bank Licensed",
      desc: lang === "bn" ? "আর্থিক প্রতিষ্ঠান আইন ১৯৯৩" : "Regulated NBFI under FI Act 1993",
    },
    {
      icon: <Award className="w-5 h-5 text-amber-600" />,
      title: lang === "bn" ? "এ+ ক্রেডিট রেটিং" : "A+ Credit Rating",
      desc: lang === "bn" ? "সুদৃঢ় মূলধন ও তারল্য ভিত্তি" : "Strong capital adequacy & liquidity",
    },
    {
      icon: <Landmark className="w-5 h-5 text-nhfil-navy" />,
      title: lang === "bn" ? "ডিএসই ও সিএসই তালিকাভুক্ত" : "DSE & CSE Listed",
      desc: lang === "bn" ? "স্বচ্ছ কর্পোরেট সুশাসন" : "Publicly listed institutional governance",
    },
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-20">
        {/* 1. Institutional Trust Pillars + Sponsor Institutions */}
        <div className="space-y-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
            <div>
              <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-nhfil-navy/5 text-nhfil-navy text-xs font-bold uppercase tracking-wider mb-3">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                <span>{lang === "bn" ? "প্রাতিষ্ঠানিক আস্থা" : "Institutional Trust & Governance"}</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight font-heading">
                {lang === "bn"
                  ? "কেন ন্যাশনাল হাউজিং ফাইন্যান্স?"
                  : "Backed by Institutional Strength"}
              </h2>
            </div>
            <Link
              href="/company-profile"
              className="inline-flex items-center space-x-2 text-xs font-bold uppercase tracking-wider text-nhfil-blue hover:text-nhfil-navy transition-colors"
            >
              <span>{lang === "bn" ? "প্রতিষ্ঠানের প্রোফাইল" : "Corporate Profile"}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {metrics.map((m) => (
              <div
                key={m.title}
                className="bg-slate-50/70 rounded-3xl p-6 shadow-[0_8px_30px_rgb(0,0,0,0.04)] flex items-start space-x-4"
              >
                <div className="w-11 h-11 rounded-2xl bg-white shadow-sm flex items-center justify-center shrink-0">
                  {m.icon}
                </div>
                <div>
                  <h3 className="text-sm font-bold text-slate-900 font-heading">{m.title}</h3>
                  <p className="text-xs text-slate-500 mt-1 leading-relaxed">{m.desc}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Sponsor Shareholders Strip */}
          <div className="bg-slate-50/80 rounded-3xl p-6 shadow-[0_8px_30px_rgb(0,0,0,0.03)]">
            <p className="text-[10px] font-extrabold uppercase tracking-widest text-slate-500 mb-4 text-center">
              {lang === "bn"
                ? "উদ্যোক্তা শেয়ারহোল্ডার ও প্রাতিষ্ঠানিক অংশীদারবৃন্দ"
                : "Sponsor Shareholders & Institutional Backers"}
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              {sponsors.map((sp) => (
                <div
                  key={sp.name}
                  className="bg-white border border-slate-200 rounded-xl px-3.5 py-2 shadow-2xs flex items-center space-x-2.5"
                >
                  {sp.logo ? (
                    <img
                      src={sp.logo}
                      alt={lang === "bn" ? sp.nameBn : sp.name}
                      className="h-7 w-auto max-w-[48px] object-contain shrink-0"
                    />
                  ) : (
                    <Landmark className="w-4 h-4 text-nhfil-blue shrink-0" />
                  )}
                  <div className="text-left">
                    <span className="text-xs font-bold text-slate-800 block leading-tight">
                      {lang === "bn" ? sp.nameBn : sp.name}
                    </span>
                    <span className="text-[10px] text-slate-400 hidden sm:block leading-tight">
                      {lang === "bn" ? sp.badgeBn : sp.badge}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 2. Board of Directors Preview */}
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4">
            <div>
              <div className="inline-flex items-center space-x-2 text-xs font-bold uppercase tracking-wider text-nhfil-blue mb-1">
                <Users className="w-3.5 h-3.5" />
                <span>{lang === "bn" ? "পরিচালনা পর্ষদ" : "Board of Directors"}</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-black text-slate-900 font-heading">
                {lang === "bn" ? "সম্মানিত পরিচালনা পর্ষদ" : "Honorable Board of Directors"}
              </h3>
            </div>
            <Link
              href="/board-of-directors"
              className="inline-flex items-center space-x-2 px-5 py-2.5 rounded-full bg-white shadow-[0_4px_16px_rgb(0,0,0,0.04)] text-slate-700 hover:text-nhfil-blue text-xs font-bold uppercase tracking-wider transition-colors"
            >
              <span>{lang === "bn" ? "সকল পরিচালক দেখুন" : "View Full Board"}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {featuredDirectors.map((director) => {
              const initials = director.name
                .replace(/^(Mr\.|Ms\.|Dr\.|Alhaj|Engr\.|Advocate)\s+/i, "")
                .split(/\s+/)
                .slice(0, 2)
                .map((w) => w[0])
                .join("")
                .toUpperCase();
              return (
                <div
                  key={director.id}
                  className="bg-slate-50/70 rounded-3xl p-6 shadow-[0_8px_30px_rgb(0,0,0,0.04)] flex flex-col justify-between hover:shadow-[0_20px_40px_rgb(0,0,0,0.08)] transition-all group"
                >
                  <div className="flex items-start space-x-4">
                    <div className="relative w-16 h-16 rounded-2xl overflow-hidden bg-gradient-to-br from-nhfil-navy to-[#009fe1] flex items-center justify-center text-white font-black text-lg shrink-0 shadow-sm">
                      <span aria-hidden="true">{initials}</span>
                      <SafeImage
                        src={director.image}
                        alt={director.name}
                        fill
                        priority
                        sizes="64px"
                        fallbackSrc="/logo-nhfil.svg"
                        className="object-cover object-top"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <h4 className="text-base font-bold text-slate-900 font-heading leading-snug">
                        {director.name}
                      </h4>
                      <p className="text-xs font-semibold text-[#009fe1] mt-0.5">{director.role}</p>
                      {director.representation && (
                        <p className="text-xs text-slate-500 mt-0.5">
                          {director.representation}
                        </p>
                      )}
                    </div>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-600 mt-4 leading-relaxed">
                    {director.bio}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* 3. Latest Regulatory Notices & Client Voices */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-8 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Bell className="w-4 h-4 text-nhfil-blue" />
                <h3 className="text-xl font-black text-slate-900 font-heading">
                  {lang === "bn" ? "সর্বশেষ বিজ্ঞপ্তি ও সংবাদ" : "Latest Regulatory Notices"}
                </h3>
              </div>
              <Link
                href="/notice-board"
                className="text-xs font-bold text-nhfil-blue hover:text-nhfil-navy uppercase tracking-wider inline-flex items-center space-x-1"
              >
                <span>{lang === "bn" ? "সকল বিজ্ঞপ্তি" : "All Notices"}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {featuredNotices.map((notice) => (
                <Link
                  key={notice.id}
                  href="/notice-board"
                  className="bg-slate-50/60 rounded-3xl p-5 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_20px_40px_rgb(0,0,0,0.08)] transition-all flex flex-col justify-between group"
                >
                  <div>
                    <div className="flex items-center justify-between text-[11px] text-slate-400 mb-2">
                      <span className="px-2 py-0.5 rounded-full bg-slate-100 text-slate-700 font-semibold">
                        {notice.category}
                      </span>
                      <span className="inline-flex items-center space-x-1">
                        <Calendar className="w-3 h-3" />
                        <span>{notice.date}</span>
                      </span>
                    </div>
                    <h4 className="text-sm font-bold text-slate-900 font-heading group-hover:text-nhfil-blue transition-colors line-clamp-2">
                      {notice.title}
                    </h4>
                    <p className="text-xs text-slate-500 mt-1.5 line-clamp-2 leading-relaxed">
                      {notice.summary}
                    </p>
                  </div>
                  <span className="mt-4 text-xs font-bold text-nhfil-blue inline-flex items-center space-x-1">
                    <span>{lang === "bn" ? "বিস্তারিত পড়ুন" : "Read Notice"}</span>
                    <ArrowRight className="w-3 h-3" />
                  </span>
                </Link>
              ))}
            </div>
          </div>

          <div className="lg:col-span-4 space-y-4">
            <h3 className="text-xl font-black text-slate-900 font-heading">
              {lang === "bn" ? "গ্রাহকদের অভিজ্ঞতা" : "Client Voices"}
            </h3>
            <div className="space-y-4">
              <div className="bg-slate-50/70 rounded-3xl p-6 shadow-[0_8px_30px_rgb(0,0,0,0.04)]">
                <Quote className="w-4 h-4 text-nhfil-blue mb-2" />
                <p className="text-xs text-slate-600 leading-relaxed">
                  {lang === "bn"
                    ? "“ধানমন্ডিতে আমাদের অ্যাপার্টমেন্ট কেনার ৭০% অর্থায়ন এনএইচএফআইএল অত্যন্ত স্বচ্ছ আইনি যাচাই ও নির্ধারিত কিস্তিতে সম্পন্ন করেছে।”"
                    : "“NHFIL financed 70% of our apartment in Dhanmondi with clear legal title vetting and predictable monthly EMIs.”"}
                </p>
                <p className="text-xs font-bold text-slate-900 mt-2.5">
                  {lang === "bn" ? "মাহমুদুল হাসান · গৃহঋণ গ্রাহক" : "Mahmudul Hasan · Home Loan Client"}
                </p>
              </div>
              <div className="bg-slate-50/70 rounded-3xl p-6 shadow-[0_8px_30px_rgb(0,0,0,0.04)]">
                <Quote className="w-4 h-4 text-emerald-600 mb-2" />
                <p className="text-xs text-slate-600 leading-relaxed">
                  {lang === "bn"
                    ? "“চট্টগ্রাম শাখার আন্তরিক সহযোগিতায় আমাদের পরিবারের কোটিপতি ও মুদারাবা সঞ্চয় স্কিম নির্বিঘ্নে পরিচালিত হচ্ছে।”"
                    : "“Our family Kotipoti and Mudaraba schemes run seamlessly with responsive branch support in Chattogram.”"}
                </p>
                <p className="text-xs font-bold text-slate-900 mt-2.5">
                  {lang === "bn" ? "ফারহানা রহমান · আমানত গ্রাহক" : "Farhana Rahman · Deposit Client"}
                </p>
              </div>
            </div>
          </div>
        </div>
        {/* 4. Featured NHFIL Campaigns */}
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#009fe1]">
                {lang === "bn" ? "জাতীয় গৃহায়ণ প্রচারণা" : "NHFIL Campaigns"}
              </span>
              <h3 className="text-2xl sm:text-3xl font-black text-slate-900 font-heading mt-1">
                {lang === "bn" ? "আপনার ঠিকানা, আমাদের অঙ্গীকার" : "Featured NHFIL Campaigns"}
              </h3>
            </div>
            <Link
              href="/deposits"
              className="text-xs font-bold text-[#009fe1] hover:text-nhfil-navy uppercase tracking-wider inline-flex items-center space-x-1"
            >
              <span>{lang === "bn" ? "সব স্কিম দেখুন" : "Explore Schemes"}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              {
                src: "/assets/slider-1.jpg",
                title: lang === "bn" ? "কোটিপতি ও সঞ্চয় পরিকল্পনা" : "Kotipoti & Wealth Planning",
                href: "/deposits/10",
              },
              {
                src: "/assets/slider-2.jpg",
                title: lang === "bn" ? "স্বপ্নের আবাসন অর্থায়ন" : "Dream Home Financing",
                href: "/loans/5",
              },
              {
                src: "/assets/slider-3.jpg",
                title: lang === "bn" ? "নিরাপদ গৃহায়ণ ঋণ" : "Trusted Home Mortgage Finance",
                href: "/loans/11",
              },
              {
                src: "/assets/slider-4.jpg",
                title: lang === "bn" ? "প্রবাসী ও পরিবার সঞ্চয়" : "NRB & Family Savings",
                href: "/loans/13",
              },
              {
                src: "/assets/slider-5.jpg",
                title: lang === "bn" ? "শরীয়াহ ও টেকসই বিনিয়োগ" : "Shariah & Sustainable Growth",
                href: "/islamic",
              },
              {
                src: "/assets/slider-teacup.jpg",
                title: lang === "bn" ? "পরিবারের আগামীর নিশ্চয়তা" : "Securing Every Family Milestone",
                href: "/deposits/7",
              },
            ].map((camp) => (
              <Link
                key={camp.src}
                href={camp.href}
                className="group relative rounded-3xl overflow-hidden bg-slate-900 shadow-[0_8px_30px_rgb(0,0,0,0.06)] aspect-[16/10]"
              >
                <img
                  src={camp.src}
                  alt={camp.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#040B16]/85 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between text-white">
                  <span className="text-sm font-bold font-heading">{camp.title}</span>
                  <ArrowRight className="w-4 h-4 text-[#009fe1] shrink-0" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
