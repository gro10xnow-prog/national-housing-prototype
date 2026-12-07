"use client";

import React from "react";
import Link from "next/link";
import {
  Building2,
  ShieldCheck,
  MapPin,
  Users,
  ChevronRight
} from "lucide-react";
import LocalizedHeader from "@/components/ui/LocalizedHeader";
import { useLanguage } from "@/context/LanguageContext";

export default function CompanyProfilePage() {
  const { lang } = useLanguage();

  const milestones = [
    {
      year: lang === "bn" ? "আগস্ট ১৯৯৮" : "August 1998",
      event:
        lang === "bn"
          ? "কোম্পানি আইন ১৯৯৪-এর অধীনে পাবলিক লিমিটেড কোম্পানি হিসেবে নিবন্ধিত।"
          : "Incorporated as a Public Limited Company under the Companies Act 1994.",
    },
    {
      year: lang === "bn" ? "ডিসেম্বর ১৯৯৮" : "December 1998",
      event:
        lang === "bn"
          ? "আর্থিক প্রতিষ্ঠান আইন ১৯৯৩-এর অধীনে বাংলাদেশ ব্যাংক থেকে আনুষ্ঠানিক এনবিএফআই লাইসেন্স লাভ।"
          : "Obtained formal NBFI operating license from Bangladesh Bank under Financial Institutions Act 1993.",
    },
    {
      year: lang === "bn" ? "২০০৮" : "2008",
      event:
        lang === "bn"
          ? "সাধারণ বিনিয়োগকারীদের জন্য সফলভাবে আইপিও (IPO) প্রকাশ এবং ঢাকা ও চট্টগ্রাম স্টক এক্সচেঞ্জে তালিকাভুক্তি।"
          : "Initial Public Offering (IPO) successfully floated to general investors and listed on DSE and CSE.",
    },
    {
      year: lang === "bn" ? "২০২৩" : "2023",
      event:
        lang === "bn"
          ? "বিশেষায়িত গৃহঋণ ও প্রাতিষ্ঠানিক অর্থায়নে ২৫ বছরের গৌরবময় সাফল্য উদযাপন।"
          : "Celebrated 25 Years of Excellence in specialized home mortgage and institutional financing.",
    },
    {
      year: lang === "bn" ? "বর্তমান" : "Present",
      event:
        lang === "bn"
          ? "দেশব্যাপী ৯টি কৌশলগত আঞ্চলিক শাখার মাধ্যমে হাজারো সন্তুষ্ট গৃহমালিককে সেবা প্রদান।"
          : "Operating 9 strategic regional branches with thousands of satisfied homeowners nationwide.",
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
            {lang === "bn" ? "প্রতিষ্ঠানের পরিচিতি" : "Company Profile"}
          </span>
        </div>

        {/* Header */}
        <LocalizedHeader
          badgeEn="Corporate Heritage"
          badgeBn="প্রাতিষ্ঠানিক ঐতিহ্য"
          titleEn="Company Profile & History"
          titleBn="প্রতিষ্ঠানের পরিচিতি ও ইতিহাস"
          descEn="National Housing Finance PLC • Pioneering housing finance and sustainable wealth generation in Bangladesh since 1998."
          descBn="ন্যাশনাল হাউজিং ফাইন্যান্স পিএলসি • ১৯৯৮ সাল থেকে বাংলাদেশে গৃহায়ণ অর্থায়ন ও টেকসই সম্পদ সৃষ্টির পথপ্রদর্শক।"
          icon={<Building2 className="w-4 h-4" />}
        />

        {/* Narrative Card */}
        <div className="bg-white rounded-3xl p-8 sm:p-12 border border-slate-200 shadow-card space-y-6 text-slate-700 leading-relaxed text-justify text-sm sm:text-base">
          {lang === "bn" ? (
            <>
              <p>
                <strong>ন্যাশনাল হাউজিং ফাইন্যান্স পিএলসি (এনএইচএফআইএল)</strong> বেসরকারি খাতের একটি শীর্ষস্থানীয় গৃহায়ণ অর্থায়ন প্রতিষ্ঠান, যা কোম্পানি আইন ১৯৯৪-এর অধীনে <strong>আগস্ট ১৯৯৮</strong> সালে পাবলিক লিমিটেড কোম্পানি হিসেবে নিবন্ধিত হয় এবং <strong>ডিসেম্বর ১৯৯৮</strong> সালে আর্থিক প্রতিষ্ঠান আইন ১৯৯৩-এর অধীনে বাংলাদেশ ব্যাংক থেকে লাইসেন্স প্রাপ্ত হয়।
              </p>
              <p>
                প্রতিষ্ঠানের মূল লক্ষ্য হলো সাধারণ মানুষের মৌলিক আবাসন চাহিদা পূরণ, দেশের আবাসন খাত সম্প্রসারণ এবং সাশ্রয়ী গৃহমালিকানা উৎসাহিত করার উদ্দেশ্যে বাড়ি, প্লট, ফ্ল্যাট, রিয়েল এস্টেট ও বাণিজ্যিক স্পেস ক্রয় ও নির্মাণে অর্থায়ন করা।
              </p>
              <p>
                বিশেষায়িত গৃহঋণের পাশাপাশি এনএইচএফআইএল মেয়াদী আমানত ও সঞ্চয় স্কিম গ্রহণ, এসএমই অর্থায়ন, প্রকল্প অর্থায়ন, লিজ অর্থায়ন এবং কর্পোরেট ও বাণিজ্যিক গ্রাহকদের মেয়াদী ঋণ সুবিধা প্রদান করে আসছে। আমাদের লিজ ফাইন্যান্স সুবিধা শিল্প প্রতিষ্ঠানগুলোকে মূলধনী যন্ত্রপাতি, জেনারেটর, চিকিৎসা সরঞ্জাম ও বাণিজ্যিক যানবাহন সংগ্রহে সহায়তা করে।
              </p>
            </>
          ) : (
            <>
              <p>
                <strong>National Housing Finance PLC</strong> is a private sector housing finance company incorporated in <strong>August 1998</strong> as a public limited company under the Companies Act 1994. The Company obtained license from Bangladesh Bank under the Financial Institutions Act, 1993 in <strong>December 1998</strong>.
              </p>

              <p>
                The main objectives of the Company are to carry on the business of financing the acquisition, construction, development and purchase of houses, plots, apartments, real estates, commercial spaces etc. with a view to providing finance for peoples&apos; basic need for shelter, enhance the housing stock of the country, and promote affordable home ownership.
              </p>

              <p>
                In addition to specialized housing mortgage loans, NHFIL is actively involved in accepting term deposits and savings schemes, SME financing, Project financing, Lease financing, and Term loan facilities to corporate and commercial clients. Our lease financing facility empowers industries to procure capital machinery, industrial generators, medical equipment, and commercial vehicles without straining operational liquidity.
              </p>
            </>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-4 not-prose">
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-center">
              <span className="text-xs uppercase font-bold text-slate-500">
                {lang === "bn" ? "অনুমোদিত মূলধন" : "Authorized Capital"}
              </span>
              <p className="text-xl sm:text-2xl font-black text-nhfil-navy mt-1">
                {lang === "bn" ? "২,০০০ মিলিয়ন টাকা" : "BDT 2,000 Million"}
              </p>
            </div>
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-center">
              <span className="text-xs uppercase font-bold text-slate-500">
                {lang === "bn" ? "পরিশোধিত মূলধন" : "Paid-up Capital"}
              </span>
              <p className="text-xl sm:text-2xl font-black text-nhfil-blue mt-1">
                {lang === "bn" ? "১,১৭০.৩১ মিলিয়ন টাকা" : "BDT 1,170.31 Million"}
              </p>
            </div>
          </div>

          {lang === "bn" ? (
            <p>
              এনএইচএফআইএল ২০০৮ সালে আইপিও-র মাধ্যমে সাধারণ বিনিয়োগকারীদের কাছে শেয়ার ছেড়েছে এবং <strong>ঢাকা স্টক এক্সচেঞ্জ পিএলসি (DSE)</strong> ও <strong>চট্টগ্রাম স্টক এক্সচেঞ্জ পিএলসি (CSE)</strong>-তে তালিকাভুক্ত। বর্তমানে ঢাকা, চট্টগ্রাম, বগুড়া, রংপুর, গাজীপুর, ফেনী ও রাজশাহী জেলায় <strong>৯টি শাখার</strong> মাধ্যমে প্রতিষ্ঠানটি সেবা পরিচালনা করছে।
            </p>
          ) : (
            <p>
              NHFIL floated its shares in 2008 to general investors through an Initial Public Offering (IPO) and is listed with the <strong>Dhaka Stock Exchange Limited (DSE)</strong> and <strong>Chittagong Stock Exchange Limited (CSE)</strong>. The Company operates with <strong>Nine (9) branches</strong> covering Dhaka, Chattogram, Bogura, Rangpur, Gazipur, Feni, and Rajshahi districts.
            </p>
          )}
        </div>

        {/* Milestone Timeline */}
        <div className="bg-white rounded-3xl p-8 sm:p-12 border border-slate-200 shadow-card space-y-6">
          <h2 className="text-2xl font-bold text-slate-900 font-heading">
            {lang === "bn" ? "গুরুত্বপূর্ণ কর্পোরেট মাইলফলক" : "Key Corporate Milestones"}
          </h2>
          <div className="space-y-6 relative before:absolute before:left-3 before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-200 pl-8">
            {milestones.map((m, idx) => (
              <div key={idx} className="relative space-y-1">
                <div className="absolute -left-[30px] top-1.5 w-3 h-3 rounded-full bg-nhfil-blue border-2 border-white ring-2 ring-nhfil-blue/20" />
                <span className="text-xs font-bold uppercase tracking-wider text-nhfil-blue">
                  {m.year}
                </span>
                <p className="text-sm font-semibold text-slate-800">{m.event}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Links */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4">
          <Link
            href="/mission-vision"
            className="p-6 rounded-2xl bg-white border border-slate-200 hover:border-nhfil-blue hover:shadow-card-hover transition-all text-center group"
          >
            <ShieldCheck className="w-8 h-8 text-nhfil-blue mx-auto mb-2" />
            <h3 className="font-bold text-slate-900 group-hover:text-nhfil-blue">
              {lang === "bn" ? "লক্ষ্য ও উদ্দেশ্য" : "Mission & Vision"}
            </h3>
            <p className="text-xs text-slate-500 mt-1">
              {lang === "bn" ? "আমাদের নৈতিক মূল্যবোধ ও লক্ষ্য" : "Our ethical values & purpose"}
            </p>
          </Link>

          <Link
            href="/board-of-directors"
            className="p-6 rounded-2xl bg-white border border-slate-200 hover:border-nhfil-blue hover:shadow-card-hover transition-all text-center group"
          >
            <Users className="w-8 h-8 text-nhfil-blue mx-auto mb-2" />
            <h3 className="font-bold text-slate-900 group-hover:text-nhfil-blue">
              {lang === "bn" ? "পরিচালনা পর্ষদ" : "Board of Directors"}
            </h3>
            <p className="text-xs text-slate-500 mt-1">
              {lang === "bn" ? "সম্মানিত নেতৃত্ব ও পরিচিতি" : "Honorable leadership & bios"}
            </p>
          </Link>

          <Link
            href="/location"
            className="p-6 rounded-2xl bg-white border border-slate-200 hover:border-nhfil-blue hover:shadow-card-hover transition-all text-center group"
          >
            <MapPin className="w-8 h-8 text-nhfil-blue mx-auto mb-2" />
            <h3 className="font-bold text-slate-900 group-hover:text-nhfil-blue">
              {lang === "bn" ? "শাখা নেটওয়ার্ক (৯টি)" : "Branch Network (9)"}
            </h3>
            <p className="text-xs text-slate-500 mt-1">
              {lang === "bn" ? "দেশব্যাপী শাখার ঠিকানা খুঁজুন" : "Locate offices across Bangladesh"}
            </p>
          </Link>
        </div>
      </div>
    </div>
  );
}
