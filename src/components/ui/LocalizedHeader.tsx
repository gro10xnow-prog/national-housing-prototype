"use client";

import React from "react";
import { useLanguage } from "@/context/LanguageContext";

interface LocalizedHeaderProps {
  badgeEn: string;
  badgeBn: string;
  titleEn: string;
  titleBn: string;
  descEn: string;
  descBn: string;
  icon?: React.ReactNode;
}

export default function LocalizedHeader({
  badgeEn,
  badgeBn,
  titleEn,
  titleBn,
  descEn,
  descBn,
  icon,
}: LocalizedHeaderProps) {
  const { lang } = useLanguage();
  return (
    <div className="text-center max-w-3xl mx-auto space-y-3">
      <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-nhfil-blue/10 text-nhfil-blue text-xs font-bold uppercase tracking-wider">
        {icon}
        <span>{lang === "bn" ? badgeBn : badgeEn}</span>
      </div>
      <h1 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight font-heading">
        {lang === "bn" ? titleBn : titleEn}
      </h1>
      <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
        {lang === "bn" ? descBn : descEn}
      </p>
    </div>
  );
}
