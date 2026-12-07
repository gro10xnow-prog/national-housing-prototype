"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Sparkles, ArrowRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export default function FloatingPreQualifier() {
  const pathname = usePathname();
  const { lang } = useLanguage();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 540);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!visible || pathname?.startsWith("/admin") || pathname?.startsWith("/apply")) {
    return null;
  }

  return (
    <Link
      href="/apply"
      className="hidden md:inline-flex fixed bottom-5 right-5 z-40 items-center space-x-2 px-4 py-3 rounded-full bg-[#009fe1] hover:bg-sky-500 text-white text-xs font-bold uppercase tracking-wider shadow-[0_12px_32px_rgba(0,159,225,0.45)] transition-all hover:-translate-y-0.5"
    >
      <Sparkles className="w-3.5 h-3.5" />
      <span>{lang === "bn" ? "ঋণ প্রাক-যোগ্যতা" : "Loan Pre-Qualifier"}</span>
      <ArrowRight className="w-3.5 h-3.5" />
    </Link>
  );
}
