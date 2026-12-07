"use client";

import React from "react";
import Link from "next/link";
import { Lock, ChevronRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export default function AmlPolicyClient() {
  const { lang } = useLanguage();

  return (
    <div className="py-12 bg-slate-50 min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-10">
        {/* Breadcrumb */}
        <div className="flex items-center space-x-2 text-xs text-slate-500">
          <Link href="/" className="hover:text-nhfil-blue">
            {lang === "bn" ? "হোম" : "Home"}
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
          <span className="font-semibold text-slate-800">
            {lang === "bn" ? "এএমএল ও সিএফটি নীতিমালা" : "AML & CFT Policy"}
          </span>
        </div>

        {/* Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-nhfil-blue/10 text-nhfil-blue text-xs font-bold uppercase tracking-wider">
            <Lock className="w-4 h-4" />
            <span>{lang === "bn" ? "বিধিবদ্ধ কমপ্লায়েন্স" : "Statutory Compliance"}</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight font-heading">
            {lang === "bn"
              ? "এএমএল ও সিএফটি কমপ্লায়েন্স কাঠামো"
              : "AML & CFT Compliance Framework"}
          </h1>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            {lang === "bn"
              ? "বাংলাদেশ ফিন্যান্সিয়াল ইন্টেলিজেন্স ইউনিট (বিএফআইইউ)-এর নির্দেশনা অনুযায়ী মানি লন্ডারিং ও সন্ত্রাসে অর্থায়ন প্রতিরোধ নীতিমালা।"
              : "Policy statement on Anti-Money Laundering (AML) and Combating the Financing of Terrorism (CFT) under BFIU directives."}
          </p>
        </div>

        {/* Policy Content Card */}
        <div className="bg-white rounded-3xl p-8 sm:p-12 border border-slate-200 shadow-card space-y-8 text-slate-700 leading-relaxed text-sm sm:text-base">
          <section className="space-y-3">
            <h2 className="text-xl font-bold text-slate-900 font-heading">
              {lang === "bn"
                ? "১. এএমএল/সিএফটি মানদণ্ডে প্রাতিষ্ঠানিক অঙ্গীকার"
                : "1. Institutional Commitment to AML/CFT Standards"}
            </h2>
            {lang === "bn" ? (
              <>
                <p className="text-justify text-xs sm:text-sm">
                  ন্যাশনাল হাউজিং ফাইন্যান্স পিএলসি অর্থপাচার, অবৈধ সম্পত্তি লেনদেন বা সন্ত্রাসে অর্থায়নের কাজে এর আর্থিক পণ্য, সেবা বা শাখা নেটওয়ার্কের অপব্যবহার রোধে সর্বোচ্চ সততা ও স্বচ্ছতা বজায় রাখতে বদ্ধপরিকর।
                </p>
                <p className="text-justify text-xs sm:text-sm">
                  আমাদের কমপ্লায়েন্স কাঠামো <strong>মানি লন্ডারিং প্রতিরোধ আইন ২০১২ (সংশোধিত)</strong>, <strong>সন্ত্রাসবিরোধী আইন ২০০৯ (সংশোধিত)</strong> এবং বাংলাদেশ ব্যাংকের <strong>বাংলাদেশ ফিন্যান্সিয়াল ইন্টেলিজেন্স ইউনিট (বিএফআইইউ)</strong> কর্তৃক জারিকৃত সকল মাস্টার সার্কুলার কঠোরভাবে অনুসরণ করে।
                </p>
              </>
            ) : (
              <>
                <p className="text-justify text-xs sm:text-sm">
                  National Housing Finance PLC is fully committed to upholding the highest integrity standards in preventing the use of its financial products, services, or branch network for money laundering, illicit property transactions, or terrorist financing.
                </p>
                <p className="text-justify text-xs sm:text-sm">
                  Our framework adheres strictly to the{" "}
                  <strong>Money Laundering Prevention Act 2012 (as amended)</strong>, the{" "}
                  <strong>Anti-Terrorism Act 2009 (as amended)</strong>, and all corresponding Master Circulars issued by the{" "}
                  <strong>Bangladesh Financial Intelligence Unit (BFIU)</strong> of Bangladesh Bank.
                </p>
              </>
            )}
          </section>

          <section className="space-y-3 pt-4 border-t border-slate-100">
            <h2 className="text-xl font-bold text-slate-900 font-heading">
              {lang === "bn"
                ? "২. গ্রাহক পরিচিতি (KYC) ও ডিউ ডিলিজেন্স (CDD)"
                : "2. Robust Know Your Customer (KYC) & Customer Due Diligence (CDD)"}
            </h2>
            {lang === "bn" ? (
              <ul className="space-y-2 text-xs sm:text-sm list-disc pl-5">
                <li>হিসাব সক্রিয় করার পূর্বে জাতীয় পরিচয়পত্র (এনআইডি) / স্মার্ট কার্ড / বৈধ পাসপোর্টের তথ্য জাতীয় ডেটাবেজের মাধ্যমে বাধ্যতামূলক যাচাইকরণ।</li>
                <li>সকল বড় অঙ্কের আমানত এবং ঋণের ইকুইটি জমার ক্ষেত্রে অর্থের উৎস (SOF), কর রিটার্ন ও ব্যবসায়িক নথিপত্র যাচাই।</li>
                <li>রাজনৈতিকভাবে প্রভাবশালী ব্যক্তি (PEP), উচ্চ ঝুঁকিপূর্ণ খাত ও অনাবাসী গ্রাহকদের জন্য বর্ধিত ডিউ ডিলিজেন্স (EDD)।</li>
                <li>প্রাতিষ্ঠানিক ও কর্পোরেট হিসাবের ক্ষেত্রে প্রকৃত সুবিধাভোগী মালিকানা (Beneficial Ownership) শনাক্তকরণ।</li>
              </ul>
            ) : (
              <ul className="space-y-2 text-xs sm:text-sm list-disc pl-5">
                <li>Mandatory verification of authentic National ID Cards (NID) / Smart Cards / Valid Passports using national database integration prior to account activation.</li>
                <li>Verification of Source of Funds (SOF) and verifiable tax returns / business documentation for all large-value deposit placements and loan equity contributions.</li>
                <li>Enhanced Due Diligence (EDD) for Politically Exposed Persons (PEPs), high-net-worth foreign individuals, and high-risk business sectors.</li>
                <li>Beneficial ownership identification for corporate and institutional accounts.</li>
              </ul>
            )}
          </section>

          <section className="space-y-3 pt-4 border-t border-slate-100">
            <h2 className="text-xl font-bold text-slate-900 font-heading">
              {lang === "bn"
                ? "৩. কেন্দ্রীয় কমপ্লায়েন্স ইউনিট (CCU)"
                : "3. Central Compliance Unit (CCU)"}
            </h2>
            <p className="text-justify text-xs sm:text-sm">
              {lang === "bn" ? (
                <>
                  চিফ অ্যান্টি-মানি লন্ডারিং কমপ্লায়েন্স অফিসার (CAMLCO)-এর নেতৃত্বে একটি নিবেদিত{" "}
                  <strong>কেন্দ্রীয় কমপ্লায়েন্স কমিটি (CCC)</strong> সরাসরি লেনদেনের সীমা পর্যবেক্ষণ, জাতিসংঘ নিরাপত্তা পরিষদের নিষেধাজ্ঞা তালিকা (UNSC Sanctions) যাচাই এবং দেশের ৯টি শাখায় নিয়মিত এএমএল নিরীক্ষা পরিচালনা করে।
                </>
              ) : (
                <>
                  A dedicated <strong>Central Compliance Committee (CCC)</strong> headed by the Chief Anti-Money Laundering Compliance Officer (CAMLCO) directly monitors transaction thresholds, screens sanctions lists (UN Security Council Resolutions), and conducts regular AML compliance audits across all 9 regional branches.
                </>
              )}
            </p>
          </section>

          <section className="space-y-3 pt-4 border-t border-slate-100">
            <h2 className="text-xl font-bold text-slate-900 font-heading">
              {lang === "bn"
                ? "৪. সন্দেহজনক লেনদেন প্রতিবেদন (SAR / STR)"
                : "4. Suspicious Activity Reporting (SAR / STR)"}
            </h2>
            <p className="text-justify text-xs sm:text-sm">
              {lang === "bn"
                ? "আইনগত বাধ্যবাধকতার অধীনে গ্রাহকের স্বাভাবিক প্রোফাইলের সাথে অসঙ্গতিপূর্ণ বা অবৈধ লেনদেনের লক্ষণযুক্ত যেকোনো কার্যক্রম তাৎক্ষণিকভাবে নিরাপদ চ্যানেলের মাধ্যমে বাংলাদেশ ফিন্যান্সিয়াল ইন্টেলিজেন্স ইউনিট (বিএফআইইউ)-তে প্রতিবেদন করা হয়।"
                : "Under statutory obligation, any transaction deemed inconsistent with the customer's legitimate profile or presenting hallmarks of illicit concealment is reported promptly to the Bangladesh Financial Intelligence Unit (BFIU) through secure official channels."}
            </p>
          </section>
        </div>

        {/* Contact Strip */}
        <div className="p-6 rounded-3xl bg-slate-900 text-white flex flex-col sm:flex-row justify-between items-center gap-4 text-xs">
          <div>
            <p className="font-bold text-sm">
              {lang === "bn"
                ? "অ্যান্টি-মানি লন্ডারিং কমপ্লায়েন্স ডেস্ক"
                : "Anti-Money Laundering Compliance Desk"}
            </p>
            <p className="text-slate-400 mt-0.5">
              {lang === "bn"
                ? "কর্পোরেট প্রধান কার্যালয় • camlco@nationalhousingbd.com"
                : "Corporate Head Office • camlco@nationalhousingbd.com"}
            </p>
          </div>
          <Link
            href="/downloads"
            className="px-5 py-2.5 bg-nhfil-blue hover:bg-nhfil-blue-600 text-white font-bold rounded-xl transition-colors shrink-0"
          >
            {lang === "bn" ? "কেওয়াইসি আপডেট ফর্ম ডাউনলোড" : "Download KYC Update Form"}
          </Link>
        </div>
      </div>
    </div>
  );
}
