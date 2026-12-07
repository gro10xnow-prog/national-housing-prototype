"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Mail,
  Phone,
  MapPin,
  Building2,
  Clock,
  Send,
  CheckCircle2,
  AlertCircle,
  ShieldCheck,
  ChevronRight
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export default function ContactUsPage() {
  const { lang } = useLanguage();
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "Home Loan Inquiry",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="py-12 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-12">
        {/* Breadcrumb */}
        <div className="flex items-center space-x-2 text-xs text-slate-500">
          <Link href="/" className="hover:text-nhfil-blue">
            {lang === "bn" ? "হোম" : "Home"}
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
          <span className="font-semibold text-slate-800">
            {lang === "bn" ? "যোগাযোগ" : "Contact Us"}
          </span>
        </div>

        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-nhfil-blue/10 text-nhfil-blue text-xs font-bold uppercase tracking-wider">
            <Mail className="w-4 h-4" />
            <span>{lang === "bn" ? "যোগাযোগ ডেস্ক" : "Connect with NHFIL"}</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight font-heading">
            {lang === "bn" ? "আমাদের টিমের সাথে যোগাযোগ করুন" : "Get in Touch with Our Team"}
          </h1>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            {lang === "bn"
              ? "ঋণ যোগ্যতা, কোটিপতি স্কিম বা যেকোনো সহায়তার জন্য আমাদের সাথে যোগাযোগ করুন অথবা শাখা পরিদর্শন করুন।"
              : "Have an inquiry regarding loan eligibility, opening a Kotipoti scheme, or need assistance? Reach out to our team or visit our offices."}
          </p>
        </div>

        {/* Contact Form & Head Office Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Form */}
          <div className="lg:col-span-7 bg-white p-8 sm:p-10 rounded-3xl border border-slate-200 shadow-card">
            <h2 className="text-2xl font-bold text-slate-900 font-heading mb-6">
              {lang === "bn" ? "আমাদের লিখুন" : "Write to Us"}
            </h2>

            {submitted ? (
              <div className="text-center py-12 space-y-4">
                <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <h3 className="text-2xl font-bold text-slate-900 font-heading">
                  {lang === "bn" ? "বার্তা পাঠানো হয়েছে!" : "Message Sent!"}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 max-w-md mx-auto">
                  {lang === "bn"
                    ? `ধন্যবাদ, ${formData.name}। আমাদের গ্রাহক সেবা প্রতিনিধি এক কর্মদিবসের মধ্যে ${formData.email || formData.phone}-এ আপনার সাথে যোগাযোগ করবেন।`
                    : `Thank you for reaching out, ${formData.name}. Our customer support representative will get back to you at ${formData.email || formData.phone} within one business day.`}
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="px-6 py-2.5 bg-nhfil-blue text-white rounded-xl text-xs font-bold"
                >
                  {lang === "bn" ? "আরেকটি বার্তা পাঠান" : "Send Another Message"}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    {lang === "bn" ? "আপনার পূর্ণ নাম *" : "Your Full Name *"}
                  </label>
                  <input
                    type="text"
                    required
                    placeholder={lang === "bn" ? "যেমন: তানভীর আহমেদ" : "e.g. Tanvir Ahmed"}
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      {lang === "bn" ? "ইমেইল ঠিকানা *" : "Email Address *"}
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="e.g. tanvir@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      {lang === "bn" ? "যোগাযোগের ফোন নম্বর *" : "Contact Phone Number *"}
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder={lang === "bn" ? "যেমন: ০১৭১২-XXXXXX" : "e.g. 01712-XXXXXX"}
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    {lang === "bn" ? "অনুসন্ধানের বিষয় *" : "Inquiry Subject *"}
                  </label>
                  <select
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm"
                  >
                    <option value="Home Loan Inquiry">
                      {lang === "bn" ? "গৃহঋণ সম্পর্কিত জিজ্ঞাসা" : "Home Mortgage Loan Inquiry"}
                    </option>
                    <option value="SME Finance Inquiry">
                      {lang === "bn" ? "এসএমই / বাণিজ্যিক ঋণ জিজ্ঞাসা" : "SME / Commercial Loan Inquiry"}
                    </option>
                    <option value="Kotipoti / Deposit Scheme">
                      {lang === "bn" ? "কোটিপতি বা আমানত স্কিম" : "Kotipoti or Deposit Scheme"}
                    </option>
                    <option value="Islamic Banking Inquiry">
                      {lang === "bn" ? "ইসলামিক উইং (HPSM / মুদারাবা)" : "Islamic Wing (HPSM / Mudaraba)"}
                    </option>
                    <option value="Investor Inquiry">
                      {lang === "bn" ? "বিনিয়োগকারী সম্পর্ক / শেয়ার বিষয়ক" : "Investor Relations / Share Inquiry"}
                    </option>
                    <option value="General Feedback">
                      {lang === "bn" ? "সাধারণ মতামত" : "General Feedback"}
                    </option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    {lang === "bn" ? "আপনার বার্তা / প্রশ্ন *" : "Your Message / Question *"}
                  </label>
                  <textarea
                    rows={4}
                    required
                    placeholder={
                      lang === "bn"
                        ? "আপনার অর্থায়ন বা আমানত প্রয়োজনে আমরা কীভাবে সহায়তা করতে পারি?"
                        : "How can we assist your financing or deposit needs?"
                    }
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 bg-nhfil-blue hover:bg-nhfil-blue-600 text-white font-bold rounded-xl text-sm transition-all shadow-md flex items-center justify-center space-x-2"
                >
                  <Send className="w-4 h-4" />
                  <span>{lang === "bn" ? "বার্তা পাঠান" : "Send Message"}</span>
                </button>
              </form>
            )}
          </div>

          {/* Right: Key Offices Details */}
          <div className="lg:col-span-5 space-y-6">
            {/* Corporate Head Office */}
            <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-card space-y-3">
              <span className="text-[10px] uppercase font-bold text-nhfil-blue tracking-wider">
                {lang === "bn" ? "প্রধান কার্যালয়" : "Principal Headquarters"}
              </span>
              <h3 className="text-lg font-bold text-slate-900 font-heading">
                {lang === "bn" ? "কর্পোরেট প্রধান কার্যালয়" : "Corporate Head Office"}
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                {lang === "bn"
                  ? "কনকর্ড বখশ টাওয়ার (৮ম তলা), প্লট: ১১-এ, রোড নং- ৪৮, ব্লক- সিডব্লিউএন (এ), গুলশান-২, ঢাকা-১২১২"
                  : "Concord Baksh Tower (7th floor), Plot: 11-A, Road No.- 48, Block- CWN (A), Gulshan- 2, Dhaka- 1212"}
              </p>
              <div className="pt-2 text-xs space-y-1.5 text-slate-700">
                <p className="flex items-center space-x-2">
                  <Phone className="w-3.5 h-3.5 text-nhfil-blue" />
                  <span className="font-semibold">
                    {lang === "bn" ? "+৮৮ ০৯৬০৯ ২০০৫৫৫" : "+88 09609 200555"}
                  </span>
                </p>
                <p className="flex items-center space-x-2">
                  <Mail className="w-3.5 h-3.5 text-nhfil-blue" />
                  <span>info@nationalhousingbd.com</span>
                </p>
              </div>
            </div>

            {/* Registered Head Office */}
            <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-card space-y-3">
              <span className="text-[10px] uppercase font-bold text-nhfil-blue tracking-wider">
                {lang === "bn" ? "নিবন্ধিত কার্যালয়" : "Statutory Headquarters"}
              </span>
              <h3 className="text-lg font-bold text-slate-900 font-heading">
                {lang === "bn" ? "রেজিস্টার্ড হেড অফিস" : "Registered Head Office"}
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                {lang === "bn"
                  ? "ন্যাশনাল প্লাজা (৭ম ও ৮ম তলা), ১০৯ বীর উত্তম সি.আর. দত্ত রোড, ঢাকা-১২০৫"
                  : "National Plaza (7th & 8th floor), 109 Bir Uttam C.R. Dutta Road, Dhaka-1205"}
              </p>
              <div className="pt-2 text-xs space-y-1.5 text-slate-700">
                <p className="flex items-center space-x-2">
                  <Phone className="w-3.5 h-3.5 text-nhfil-blue" />
                  <span>
                    {lang === "bn"
                      ? "৮৮-০২-৯৬৭০৬১২-৪, ৮৮-০২-৯৬৭৭১৮১-২"
                      : "88-02-9670612-4, 88-02-9677181-2"}
                  </span>
                </p>
                <p className="flex items-center space-x-2">
                  <Mail className="w-3.5 h-3.5 text-nhfil-blue" />
                  <span>share@nationalhousingbd.com</span>
                </p>
              </div>
            </div>

            {/* Customer Grievance / Complain Cell */}
            <div id="complain" className="bg-amber-50/70 p-6 sm:p-8 rounded-3xl border border-amber-200 shadow-sm space-y-3">
              <div className="flex items-center space-x-2 text-amber-800">
                <AlertCircle className="w-5 h-5 text-amber-600" />
                <h3 className="text-base font-bold font-heading">
                  {lang === "bn"
                    ? "গ্রাহক অভিযোগ ও প্রতিকার সেল (GRS)"
                    : "Customer Grievance & Complain Cell"}
                </h3>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                {lang === "bn"
                  ? "গ্রাহক অসন্তুষ্টির বিষয়ে ন্যাশনাল হাউজিং জিরো-টলারেন্স নীতি অনুসরণ করে। শাখা পর্যায়ে সমাধান না হলে সরাসরি যোগাযোগ করুন:"
                  : "National Housing maintains a zero-tolerance policy towards customer dissatisfaction. If your concern is not addressed at the branch level, please escalate directly:"}
              </p>
              <div className="text-xs text-slate-800 space-y-1 font-semibold pt-1">
                <p>
                  {lang === "bn"
                    ? "হটলাইন: +৮৮ ০৯৬০৯ ২০০৫৫৫ • এক্সটেনশন: অভিযোগ ডেস্ক"
                    : "Hotline: +88 09609 200555 • Ext: Grievance Desk"}
                </p>
                <p>
                  {lang === "bn"
                    ? "ইমেইল: complain@nationalhousingbd.com"
                    : "Email: complain@nationalhousingbd.com"}
                </p>
                <p className="text-[11px] text-slate-500 font-normal">
                  {lang === "bn"
                    ? "আপনি বাংলাদেশ ব্যাংকের ফাইন্যান্সিয়াল ইন্টিগ্রিটি অ্যান্ড কাস্টমার সার্ভিসেস ডিপার্টমেন্ট (FICSD)-এও অভিযোগ জানাতে পারেন।"
                    : "You may also lodge complaints with the Financial Integrity & Customer Services Department (FICSD) of Bangladesh Bank."}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
