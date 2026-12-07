"use client";

import React from "react";
import Link from "next/link";
import { Briefcase, MapPin, Clock, ChevronRight, Users, CheckCircle2 } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export default function CareerPage() {
  const { lang } = useLanguage();

  const openings = [
    {
      title:
        lang === "bn"
          ? "সিনিয়র ক্রেডিট রিলেশনশিপ অফিসার / শাখা ব্যবস্থাপক"
          : "Senior Credit Relationship Officer / Branch Manager",
      department:
        lang === "bn" ? "রিটেইল ক্রেডিট ও মর্টগেজ লেন্ডিং" : "Retail Credit & Mortgage Lending",
      location: lang === "bn" ? "চট্টগ্রাম / রাজশাহী শাখা" : "Chattogram / Rajshahi Branches",
      experience: lang === "bn" ? "ব্যাংকিং/এনবিএফআই-তে ৫–৮ বছর" : "5 - 8 Years in Banking / NBFI",
      deadline: lang === "bn" ? "১৫ অক্টোবর ২০২৬" : "October 15, 2026",
      type: lang === "bn" ? "পূর্ণকালীন" : "Full-Time",
    },
    {
      title:
        lang === "bn"
          ? "এক্সিকিউটিভ - ইসলামিক ব্যাংকিং বিভাগ"
          : "Executive - Islamic Banking Division",
      department: lang === "bn" ? "ইসলামিক উইং" : "Islamic Wing",
      location: lang === "bn" ? "কর্পোরেট প্রধান কার্যালয় (ঢাকা)" : "Corporate Head Office (Dhaka)",
      experience:
        lang === "bn"
          ? "ইসলামিক অর্থায়নে (HPSM / মুদারাবা) ২–৪ বছর"
          : "2 - 4 Years in Islamic Financing (HPSM / Mudaraba)",
      deadline: lang === "bn" ? "২০ অক্টোবর ২০২৬" : "October 20, 2026",
      type: lang === "bn" ? "পূর্ণকালীন" : "Full-Time",
    },
    {
      title:
        lang === "bn"
          ? "সিনিয়র অফিসার - আইটি ও কোর ব্যাংকিং সিস্টেমস"
          : "Senior Officer - IT & Core Banking Systems",
      department: lang === "bn" ? "তথ্য প্রযুক্তি বিভাগ" : "Information Technology",
      location: lang === "bn" ? "কর্পোরেট প্রধান কার্যালয় (ঢাকা)" : "Corporate Head Office (Dhaka)",
      experience:
        lang === "bn"
          ? "ব্যাংকিং সফটওয়্যার ও অবকাঠামোতে ৩–৫ বছর"
          : "3 - 5 Years in Banking Software & Infrastructure",
      deadline: lang === "bn" ? "২৫ অক্টোবর ২০২৬" : "October 25, 2026",
      type: lang === "bn" ? "পূর্ণকালীন" : "Full-Time",
    },
  ];

  return (
    <div className="py-12 bg-slate-50 min-h-screen">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 space-y-12">
        <div className="flex items-center space-x-2 text-xs text-slate-500">
          <Link href="/" className="hover:text-nhfil-blue">
            {lang === "bn" ? "হোম" : "Home"}
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
          <span className="font-semibold text-slate-800">
            {lang === "bn" ? "ক্যারিয়ার ও নিয়োগ বিজ্ঞপ্তি" : "Careers & Vacancies"}
          </span>
        </div>

        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-nhfil-blue/10 text-nhfil-blue text-xs font-bold uppercase tracking-wider">
            <Briefcase className="w-4 h-4" />
            <span>{lang === "bn" ? "আমাদের দলে যোগ দিন" : "Join Our Team"}</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight font-heading">
            {lang === "bn"
              ? "এনএইচএফআইএল-এ ক্যারিয়ার সুযোগ"
              : "Career Opportunities at NHFIL"}
          </h1>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            {lang === "bn"
              ? "পারফরম্যান্সভিত্তিক সংস্কৃতি ও পেশাগত উন্নয়নের মাধ্যমে বাংলাদেশের অন্যতম শীর্ষ বিশেষায়িত গৃহায়ণ আর্থিক প্রতিষ্ঠানে আপনার ক্যারিয়ার গড়ুন।"
              : "Build your professional career with one of Bangladesh's leading specialized housing financial institutions with performance culture and career growth."}
          </p>
        </div>

        {/* Culture Highlights */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-2 text-center">
            <Users className="w-8 h-8 text-nhfil-blue mx-auto mb-2" />
            <h3 className="font-bold text-slate-900">
              {lang === "bn" ? "মেধাভিত্তিক সংস্কৃতি" : "Meritocratic Culture"}
            </h3>
            <p className="text-xs text-slate-500">
              {lang === "bn"
                ? "সকল বিভাগে সমান সুযোগ ও কর্মদক্ষতাভিত্তিক প্রণোদনা।"
                : "Equal opportunities and performance incentives across all departments."}
            </p>
          </div>
          <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-2 text-center">
            <Clock className="w-8 h-8 text-emerald-500 mx-auto mb-2" />
            <h3 className="font-bold text-slate-900">
              {lang === "bn" ? "প্রশিক্ষণ ও দক্ষতা বৃদ্ধি" : "Training & Upskilling"}
            </h3>
            <p className="text-xs text-slate-500">
              {lang === "bn"
                ? "বিআইবিএম ও ইনস্টিটিউট প্রোগ্রামের মাধ্যমে নিয়মিত পেশাগত উন্নয়ন।"
                : "Continuous professional development through BIBM and institute programs."}
            </p>
          </div>
          <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-2 text-center">
            <CheckCircle2 className="w-8 h-8 text-amber-500 mx-auto mb-2" />
            <h3 className="font-bold text-slate-900">
              {lang === "bn" ? "প্রতিযোগিতামূলক বেতন-ভাতা" : "Competitive Compensation"}
            </h3>
            <p className="text-xs text-slate-500">
              {lang === "bn"
                ? "মানসম্মত সুযোগ-সুবিধা, প্রভিডেন্ট ফান্ড, গ্র্যাচুইটি ও স্বাস্থ্যবীমা।"
                : "Industry-standard benefits, provident fund, gratuity, and healthcare cover."}
            </p>
          </div>
        </div>

        {/* Current Job Openings */}
        <div className="bg-white rounded-3xl p-8 sm:p-10 border border-slate-200 shadow-card space-y-6">
          <h2 className="text-2xl font-bold text-slate-900 font-heading">
            {lang === "bn" ? "চলমান নিয়োগ বিজ্ঞপ্তি" : "Current Vacancies"}
          </h2>

          <div className="space-y-4">
            {openings.map((job, idx) => (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-slate-50 border border-slate-200 hover:border-nhfil-blue transition-colors flex flex-col md:flex-row justify-between items-start md:items-center gap-4"
              >
                <div className="space-y-1.5">
                  <span className="px-2.5 py-0.5 rounded-full bg-nhfil-blue/10 text-nhfil-blue font-bold text-[10px] uppercase">
                    {job.type} &bull; {job.department}
                  </span>
                  <h3 className="text-base font-bold text-slate-900">{job.title}</h3>
                  <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500 pt-1">
                    <span className="flex items-center space-x-1">
                      <MapPin className="w-3.5 h-3.5 text-slate-400" />
                      <span>{job.location}</span>
                    </span>
                    <span>&bull;</span>
                    <span>
                      {lang === "bn" ? "অভিজ্ঞতা:" : "Experience:"} {job.experience}
                    </span>
                    <span>&bull;</span>
                    <span className="text-amber-600 font-medium">
                      {lang === "bn" ? "আবেদনের শেষ তারিখ:" : "Deadline:"} {job.deadline}
                    </span>
                  </div>
                </div>

                <a
                  href={`mailto:career@nationalhousingbd.com?subject=Application for ${encodeURIComponent(job.title)}`}
                  className="px-5 py-2.5 bg-nhfil-blue hover:bg-nhfil-blue-600 text-white font-bold text-xs rounded-xl transition-all shadow-sm shrink-0"
                >
                  {lang === "bn" ? "ইমেইলে আবেদন করুন" : "Apply via Email"}
                </a>
              </div>
            ))}
          </div>

          <div className="p-4 rounded-2xl bg-blue-50 border border-blue-100 text-xs text-nhfil-navy">
            <p>
              {lang === "bn" ? (
                <>
                  যোগ্য আগ্রহী প্রার্থীদের সাম্প্রতিক ছবিসহ পূর্ণাঙ্গ জীবনবৃত্তান্ত ইমেইল করার জন্য অনুরোধ করা যাচ্ছে:{" "}
                  <strong className="text-nhfil-blue">career@nationalhousingbd.com</strong>
                </>
              ) : (
                <>
                  Interested candidates meeting the criteria are requested to email their detailed resume along with a recent photograph to:{" "}
                  <strong className="text-nhfil-blue">career@nationalhousingbd.com</strong>.
                </>
              )}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
