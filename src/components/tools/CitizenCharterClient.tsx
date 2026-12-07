"use client";

import React from "react";
import Link from "next/link";
import {
  BookOpen,
  Clock,
  ShieldCheck,
  CheckCircle2,
  ChevronRight,
  UserCheck,
  Phone,
  Mail,
  Building2,
  ExternalLink,
} from "lucide-react";
import GrievanceForm from "@/components/tools/GrievanceForm";
import { useLanguage } from "@/context/LanguageContext";

export default function CitizenCharterClient() {
  const { lang } = useLanguage();
  const isBn = lang === "bn";

  const commitments = [
    {
      service: "Home Loan Application Appraisal & Sanction",
      serviceBn: "গৃহঋণ আবেদন মূল্যায়ন ও মঞ্জুরি",
      standardTAT: "7 to 10 Working Days",
      standardTATBn: "৭ থেকে ১০ কর্মদিবস",
      requirements: "Subject to complete submission of clean title documents and income verification.",
      requirementsBn: "সঠিক মালিকানা দলিলপত্র ও আয়ের প্রমাণপত্র পূর্ণাঙ্গভাবে জমা দেওয়া সাপেক্ষে।",
    },
    {
      service: "Loan Disbursement (First Tranche)",
      serviceBn: "ঋণ বিতরণ (প্রথম কিস্তি)",
      standardTAT: "3 to 5 Working Days",
      standardTATBn: "৩ থেকে ৫ কর্মদিবস",
      requirements: "Post execution of Registered Mortgage, irrevocable power of attorney, and legal vetting.",
      requirementsBn: "নিবন্ধিত মর্টগেজ, অপ্রত্যাহারযোগ্য আমমোক্তারনামা এবং আইনি যাচাই সম্পন্ন হওয়ার পর।",
    },
    {
      service: "SME / Small Business Loan Appraisal",
      serviceBn: "এসএমই ও ক্ষুদ্র ব্যবসা ঋণ মূল্যায়ন",
      standardTAT: "5 to 7 Working Days",
      standardTATBn: "৫ থেকে ৭ কর্মদিবস",
      requirements: "Following branch physical verification of business premises and stock valuation.",
      requirementsBn: "শাখা কর্তৃক ব্যবসায়িক প্রতিষ্ঠান সরেজমিন পরিদর্শন ও মজুদ মূল্যায়নের পর।",
    },
    {
      service: "Opening of Fixed Deposit (TDR) / Kotipoti Scheme",
      serviceBn: "মেয়াদী আমানত / কোটিপতি স্কিম হিসাব খোলা",
      standardTAT: "Same Day (Within 2 Hours)",
      standardTATBn: "একই দিন (২ ঘণ্টার মধ্যে)",
      requirements: "Upon receipt of completed KYC form, NID copy, nominee photo, and cleared funds.",
      requirementsBn: "পূরণকৃত কেওয়াইসি ফরম, এনআইডি কপি, নমিনির ছবি এবং তহবিল জমা হওয়ার পর।",
    },
    {
      service: "Issuance of Account Statement / Balance Certificate",
      serviceBn: "হিসাব বিবরণী বা স্থিতি সনদপত্র প্রদান",
      standardTAT: "Instant / Same Day",
      standardTATBn: "তাৎক্ষণিক / একই দিন",
      requirements: "Available upon written request at any branch counter.",
      requirementsBn: "যেকোনো শাখা কাউন্টারে লিখিত আবেদনের ভিত্তিতে প্রদানযোগ্য।",
    },
    {
      service: "Loan Closure & Title Deed Redemption",
      serviceBn: "ঋণ সমাপ্তি ও মূল দলিল ফেরত প্রদান",
      standardTAT: "10 to 15 Working Days",
      standardTATBn: "১০ থেকে ১৫ কর্মদিবস",
      requirements: "Following full settlement of outstanding balance and redemption deed execution.",
      requirementsBn: "সমুদয় বকেয়া পরিশোধ এবং রিডেম্পশন দলিল সম্পাদনের পর।",
    },
    {
      service: "Customer Grievance & Complain Resolution (GRS)",
      serviceBn: "গ্রাহক অভিযোগ নিষ্পত্তি (জিআরএস)",
      standardTAT: "Maximum 7 Working Days",
      standardTATBn: "সর্বোচ্চ ৭ কর্মদিবস",
      requirements: "Formal acknowledgment within 24 hours of lodgment at grievance desk.",
      requirementsBn: "অভিযোগ ডেস্কে দাখিলের ২৪ ঘণ্টার মধ্যে আনুষ্ঠানিক প্রাপ্তি স্বীকারপত্র প্রদান।",
    },
  ];

  const groOfficers = [
    {
      role: "Designated Focal Point Officer (GRO)",
      roleBn: "মনোনীত ফোকাল পয়েন্ট কর্মকর্তা (জিআরও)",
      name: "Md. Mahbubur Rahman",
      nameBn: "মো. মাহবুবুর রহমান",
      designation: "Vice President & Head of Operations & Compliance",
      designationBn: "ভাইস প্রেসিডেন্ট এবং হেড অব অপারেশন্স অ্যান্ড কমপ্লায়েন্স",
      phone: "+88 02 9670612-4 Ext: 118",
      email: "complain@nationalhousingbd.com",
      address: "National Plaza (7th Floor), 109 Bir Uttam C.R. Dutta Road, Dhaka-1205",
      addressBn: "ন্যাশনাল প্লাজা (৮ম তলা), ১০৯ বীর উত্তম সি. আর. দত্ত রোড, ঢাকা-১২০৫",
    },
    {
      role: "Appellate Authority",
      roleBn: "আপিল কর্তৃপক্ষ",
      name: "Mohammad Shamsul Islam",
      nameBn: "মোহাম্মদ শামসুল ইসলাম",
      designation: "Managing Director & CEO",
      designationBn: "ব্যবস্থাপনা পরিচালক ও প্রধান নির্বাহী কর্মকর্তা",
      phone: "+88 02 9670612-4 Ext: 101",
      email: "md@nationalhousingbd.com",
      address: "Corporate Head Office, Dhaka-1205",
      addressBn: "কর্পোরেট প্রধান কার্যালয়, ঢাকা-১২০৫",
    },
  ];

  return (
    <div className="py-12 bg-slate-50 min-h-screen">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 space-y-12">
        {/* Breadcrumb */}
        <div className="flex items-center space-x-2 text-xs text-slate-500">
          <Link href="/" className="hover:text-nhfil-blue">
            {isBn ? "হোম" : "Home"}
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
          <span className="font-semibold text-slate-800">
            {isBn ? "সিটিজেন চার্টার ও অভিযোগ প্রতিকার (GRS)" : "Citizen's Charter & GRS"}
          </span>
        </div>

        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-nhfil-blue/10 text-nhfil-blue text-xs font-bold uppercase tracking-wider">
            <BookOpen className="w-4 h-4" />
            <span>{isBn ? "সেবা প্রতিশ্রুতি কাঠামো" : "Service Commitment Framework"}</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight font-heading">
            {isBn
              ? "সিটিজেন চার্টার ও অভিযোগ প্রতিকার ব্যবস্থা (জিআরএস)"
              : "Citizen's Charter & Grievance Redressal (GRS)"}
          </h1>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            {isBn
              ? "বাংলাদেশ ব্যাংকের নির্দেশনা অনুযায়ী ন্যাশনাল হাউজিং ফাইন্যান্স পিএলসি তাদের মানসম্মত সেবা প্রতিশ্রুতি, সেবা প্রদানের নির্ধারিত সময়সীমা (TAT), গ্রাহকের অধিকার এবং অনলাইন অভিযোগ নিষ্পত্তি ব্যবস্থা প্রকাশ করছে।"
              : "In compliance with Bangladesh Bank regulatory directives, National Housing Finance PLC publishes its standard service commitments, turnaround times (TAT), customer rights, and online complaint resolution system."}
          </p>
        </div>

        {/* Table of Service Commitments */}
        <div className="bg-white rounded-3xl border border-slate-200 shadow-card overflow-hidden">
          <div className="p-6 border-b border-slate-100 bg-slate-50/50">
            <h2 className="text-lg font-bold text-slate-900 font-heading">
              {isBn
                ? "আদর্শ সেবা প্রদানের সময়সীমা (Turnaround Time - TAT)"
                : "Standard Service Delivery Timeline (Turnaround Time - TAT)"}
            </h2>
            <p className="text-xs text-slate-500 mt-1">
              {isBn
                ? "বাংলাদেশ ব্যাংকের আর্থিক প্রতিষ্ঠান নির্দেশিকা অনুযায়ী দেশব্যাপী সকল ৯টি শাখা ও প্রধান কার্যালয়ে প্রযোজ্য।"
                : "Applicable across all 9 nationwide branches and corporate head offices under Bangladesh Bank FI Guidelines."}
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-slate-100/70 text-slate-700 uppercase font-bold text-[10px] tracking-wider border-b border-slate-200">
                <tr>
                  <th className="py-4 px-6">{isBn ? "সেবার ধরন" : "Service Category"}</th>
                  <th className="py-4 px-4 whitespace-nowrap">{isBn ? "নির্ধারিত সময়সীমা (TAT)" : "Standard Timeline (TAT)"}</th>
                  <th className="py-4 px-6">{isBn ? "প্রয়োজনীয় শর্তাবলী" : "Prerequisite Conditions"}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {commitments.map((item, idx) => (
                  <tr key={idx} className="hover:bg-slate-50/80 transition-colors">
                    <td className="py-4 px-6 font-bold text-slate-900">
                      <div className="flex items-center space-x-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                        <div>
                          <span>{isBn ? item.serviceBn : item.service}</span>
                          {!isBn && <p className="text-[11px] font-normal text-slate-400">{item.serviceBn}</p>}
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-4 font-bold text-nhfil-blue whitespace-nowrap">
                      <div className="inline-flex items-center space-x-1.5 px-2.5 py-1 rounded-full bg-nhfil-blue/10 text-nhfil-blue text-xs">
                        <Clock className="w-3.5 h-3.5" />
                        <span>{isBn ? item.standardTATBn : item.standardTAT}</span>
                      </div>
                    </td>
                    <td className="py-4 px-6 text-slate-500 text-xs">
                      {isBn ? item.requirementsBn : item.requirements}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Customer Rights & Fair Treatment */}
        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-sm space-y-4">
          <div className="flex items-center space-x-2 text-nhfil-blue">
            <ShieldCheck className="w-5 h-5" />
            <h3 className="font-bold text-base text-slate-900 font-heading">
              {isBn ? "গ্রাহকের অধিকার ও ন্যায্য ব্যাংকিং নীতিমালা" : "Customer Rights & Banking Fair Treatment Principles"}
            </h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs text-slate-600 leading-relaxed">
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 space-y-1">
              <strong className="text-slate-900 block font-semibold">
                {isBn ? "১. সম্পূর্ণ স্বচ্ছতার অধিকার" : "1. Right to Full Transparency"}
              </strong>
              <p>
                {isBn
                  ? "ঋণগ্রহীতা ও আমানতকারীরা চুক্তি সম্পাদনের পূর্বেই সুস্পষ্ট লিখিত শর্তাবলী, ফি তালিকা এবং সুদ হিসাবের পদ্ধতি জানার পূর্ণ অধিকার রাখেন।"
                  : "Borrowers and depositors have the uncompromised right to receive clear, written loan terms, schedules of charges, and SMART-linked rate calculation details before execution."}
              </p>
            </div>
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 space-y-1">
              <strong className="text-slate-900 block font-semibold">
                {isBn ? "২. আর্থিক তথ্যের গোপনীয়তা" : "2. Financial Privacy & Confidentiality"}
              </strong>
              <p>
                {isBn
                  ? "গ্রাহকের ব্যক্তিগত তথ্য, হিসাব বিবরণী এবং জামানত সংক্রান্ত দলিলপত্র ব্যাংকিং গোপনীয়তা আইনের অধীনে কঠোরভাবে সুরক্ষিত।"
                  : "All personal particulars, account statements, and mortgage collateral disclosures are strictly protected under banking secrecy and privacy mandates."}
              </p>
            </div>
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 space-y-1">
              <strong className="text-slate-900 block font-semibold">
                {isBn ? "৩. বিনামূল্যে কিস্তি বিবরণী প্রাপ্তি" : "3. Free Amortization Statements"}
              </strong>
              <p>
                {isBn
                  ? "ঋণগ্রহীতারা কোনো অতিরিক্ত ফি ছাড়াই যেকোনো সময় আসল ও সুদের বিভাজনসহ কিস্তি পরিশোধের তফসিল পাওয়ার অধিকার রাখেন।"
                  : "Borrowers are entitled to receive on-demand official amortization schedules illustrating principal vs. interest breakdown without levy of fees."}
              </p>
            </div>
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 space-y-1">
              <strong className="text-slate-900 block font-semibold">
                {isBn ? "৪. বৈষম্যহীন ও সমান সেবা" : "4. Non-Discriminatory Service"}
              </strong>
              <p>
                {isBn
                  ? "লিঙ্গ, অঞ্চল বা ধর্ম নির্বিশেষে সকল যোগ্য নাগরিকের জন্য সমান ও অন্তর্ভুক্তিমূলক আবাসন অর্থায়ন সেবা নিশ্চিত করা হয়।"
                  : "Equal access to financing irrespective of gender, regional origin, or religion, fostering inclusive national housing development."}
              </p>
            </div>
          </div>
        </div>

        {/* Interactive Grievance Form (GRS) */}
        <GrievanceForm />

        {/* Designated Grievance Redressal Officers (GRO) */}
        <div className="space-y-4">
          <div className="flex items-center space-x-2">
            <UserCheck className="w-5 h-5 text-nhfil-blue" />
            <h2 className="text-xl font-bold text-slate-900 font-heading">
              {isBn ? "দায়িত্বপ্রাপ্ত অভিযোগ প্রতিকার কর্মকর্তা (জিআরও)" : "Designated Grievance Redressal Officers (GRO)"}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {groOfficers.map((gro, idx) => (
              <div
                key={idx}
                className="bg-white p-6 rounded-3xl border border-slate-200 shadow-card space-y-3"
              >
                <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-slate-100 text-slate-700">
                  {isBn ? gro.roleBn : gro.role}
                </span>
                <div>
                  <h3 className="text-base font-bold text-slate-900">{isBn ? gro.nameBn : gro.name}</h3>
                  <p className="text-xs text-nhfil-blue font-semibold">{isBn ? gro.designationBn : gro.designation}</p>
                </div>
                <div className="space-y-1 text-xs text-slate-600 border-t border-slate-100 pt-3">
                  <p className="flex items-center space-x-2">
                    <Phone className="w-3.5 h-3.5 text-slate-400" />
                    <span>{gro.phone}</span>
                  </p>
                  <p className="flex items-center space-x-2">
                    <Mail className="w-3.5 h-3.5 text-slate-400" />
                    <span>{gro.email}</span>
                  </p>
                  <p className="flex items-center space-x-2">
                    <Building2 className="w-3.5 h-3.5 text-slate-400" />
                    <span className="truncate">{isBn ? gro.addressBn : gro.address}</span>
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* External Escalation Notice */}
        <div className="bg-slate-100 rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 text-xs text-slate-600">
          <div className="space-y-1">
            <strong className="text-slate-900 font-bold block text-sm">
              {isBn ? "বাংলাদেশ ব্যাংকে উচ্চতর অভিযোগ প্রেরণ" : "External Escalation to Central Bank"}
            </strong>
            <p className="max-w-2xl leading-relaxed">
              {isBn ? (
                <>
                  ৭ কর্মদিবসের মধ্যে সন্তোষজনক সমাধান না পেলে গ্রাহকগণ সরাসরি{" "}
                  <strong>ফিন্যান্সিয়াল ইন্টিগ্রিটি অ্যান্ড কাস্টমার সার্ভিসেস ডিপার্টমেন্ট (FICSD)</strong>, বাংলাদেশ ব্যাংক, মতিঝিল বা/এ, ঢাকা-১০০০ বরাবর অভিযোগ দাখিল করতে পারবেন।
                </>
              ) : (
                <>
                  If an amicable resolution is not reached within 7 working days, customers are legally entitled to lodge complaints directly with the{" "}
                  <strong>Financial Integrity and Customer Services Department (FICSD)</strong>, Bangladesh Bank, Motijheel C/A, Dhaka-1000.
                </>
              )}
            </p>
          </div>
          <a
            href="https://www.bb.org.bd"
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2 bg-white hover:bg-slate-50 border border-slate-300 text-slate-800 font-bold rounded-xl flex items-center space-x-1.5 shrink-0 transition-colors shadow-2xs"
          >
            <span>{isBn ? "বাংলাদেশ ব্যাংক এফআইসিএসডি দেখুন" : "Visit Bangladesh Bank FICSD"}</span>
            <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
          </a>
        </div>
      </div>
    </div>
  );
}
