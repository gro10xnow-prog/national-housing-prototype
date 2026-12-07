"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { interestRatesData, RateItem } from "@/data/rates";
import { newsNoticesData, NewsNoticeItem } from "@/data/news";
import { branches, Branch } from "@/data/branches";
import { useLanguage } from "@/context/LanguageContext";
import {
  ShieldCheck,
  Percent,
  Bell,
  Building2,
  ClipboardCheck,
  Save,
  RotateCcw,
  Plus,
  CheckCircle2,
  XCircle,
  Clock,
  ArrowLeft,
  Megaphone,
  Download,
  Printer,
  Eye,
  Activity,
} from "lucide-react";

type AdminTab = "rates" | "notices" | "banners" | "audit";
type RoleMode = "Maker (Operations)" | "Checker (Compliance)";

interface NoticeRow extends NewsNoticeItem {
  active: boolean;
}

interface BannerRow {
  id: string;
  badge: string;
  title: string;
  ctaLabel: string;
  active: boolean;
}

interface BranchRow extends Branch {
  status: "Operational" | "Scheduled Maintenance";
}

interface ApprovalItem {
  id: string;
  section: "Interest Rates" | "Notice Board" | "Hero Banners" | "Branch Directory";
  summary: string;
  requestedBy: string;
  requestedAt: string;
  status: "Pending" | "Approved" | "Rejected";
  remark?: string;
}

interface AuditEntry {
  id: string;
  timestamp: string;
  actor: string;
  action: string;
  target: string;
  remark?: string;
}

const STORAGE_KEY = "nhfil_admin_console_v2";

const DEFAULT_BANNERS: BannerRow[] = [
  {
    id: "banner-1",
    badge: "Specialized Home Loan Provider",
    title: "Make Your Dream Home a Reality — Up to 70% Financing",
    ctaLabel: "Explore Home Loans",
    active: true,
  },
  {
    id: "banner-2",
    badge: "Premier Wealth Creation Scheme",
    title: "National Housing Kotipoti Scheme — BDT 1.00 Crore Corpus",
    ctaLabel: "Open Kotipoti Scheme",
    active: true,
  },
  {
    id: "banner-3",
    badge: "Islamic Banking Wing",
    title: "100% Shariah-Compliant Mudaraba & HPSM Financing",
    ctaLabel: "Explore Islamic Wing",
    active: true,
  },
];

const DEFAULT_APPROVALS: ApprovalItem[] = [
  {
    id: "APR-2026-041",
    section: "Interest Rates",
    summary: "Update Flat Purchase Loan indicative band to 9.50% - 10.50%",
    requestedBy: "Maker (Operations)",
    requestedAt: "2026-03-10 10:15",
    status: "Pending",
  },
  {
    id: "APR-2026-040",
    section: "Notice Board",
    summary: "Publish Q1 2026 Unaudited Financial Statement Disclosure",
    requestedBy: "Maker (Operations)",
    requestedAt: "2026-03-08 14:40",
    status: "Approved",
    remark: "Verified against DSE/CSE filing ref #DSE-2026-19.",
  },
];

const DEFAULT_AUDIT: AuditEntry[] = [
  {
    id: "AUD-102",
    timestamp: "2026-03-10 10:15",
    actor: "Maker (Operations)",
    action: "Submitted rate schedule update",
    target: "Flat / Apartment Purchase Loan",
  },
  {
    id: "AUD-101",
    timestamp: "2026-03-08 15:02",
    actor: "Checker (Compliance)",
    action: "Approved circular publication",
    target: "APR-2026-040",
    remark: "Verified against DSE/CSE filing ref #DSE-2026-19.",
  },
];

export default function AdminConsolePage() {
  const { lang } = useLanguage();
  const [activeTab, setActiveTab] = useState<AdminTab>("rates");
  const [role, setRole] = useState<RoleMode>("Maker (Operations)");
  const [rates, setRates] = useState<RateItem[]>(() => interestRatesData.map((r) => ({ ...r })));
  const [notices, setNotices] = useState<NoticeRow[]>(() =>
    newsNoticesData.map((n) => ({ ...n, active: true }))
  );
  const [banners, setBanners] = useState<BannerRow[]>(DEFAULT_BANNERS);
  const [branchRows, setBranchRows] = useState<BranchRow[]>(() =>
    branches.map((b) => ({ ...b, status: "Operational" }))
  );
  const [approvals, setApprovals] = useState<ApprovalItem[]>(DEFAULT_APPROVALS);
  const [auditLog, setAuditLog] = useState<AuditEntry[]>(DEFAULT_AUDIT);
  const [remarksMap, setRemarksMap] = useState<Record<string, string>>({});
  const [statusMessage, setStatusMessage] = useState<string>("");

  const [newNoticeTitle, setNewNoticeTitle] = useState("");
  const [newNoticeCat, setNewNoticeCat] = useState<NewsNoticeItem["category"]>("Regulatory");
  const [newNoticeSummary, setNewNoticeSummary] = useState("");

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed.rates)) setRates(parsed.rates);
        if (Array.isArray(parsed.notices)) setNotices(parsed.notices);
        if (Array.isArray(parsed.banners)) setBanners(parsed.banners);
        if (Array.isArray(parsed.branchRows)) setBranchRows(parsed.branchRows);
        if (Array.isArray(parsed.approvals)) setApprovals(parsed.approvals);
        if (Array.isArray(parsed.auditLog)) setAuditLog(parsed.auditLog);
      }
    } catch {
      // ignore corrupted storage
    }
  }, []);

  const nowStamp = () => new Date().toISOString().slice(0, 16).replace("T", " ");

  const queueRequest = (
    section: ApprovalItem["section"],
    summary: string,
    target: string
  ) => {
    const req: ApprovalItem = {
      id: `APR-${Math.floor(100 + Math.random() * 900)}`,
      section,
      summary,
      requestedBy: role,
      requestedAt: nowStamp(),
      status: "Pending",
    };
    const logEntry: AuditEntry = {
      id: `AUD-${Math.floor(100 + Math.random() * 900)}`,
      timestamp: nowStamp(),
      actor: role,
      action: `Queued ${section} change`,
      target,
    };
    setApprovals((prev) => [req, ...prev]);
    setAuditLog((prev) => [logEntry, ...prev]);
    setStatusMessage(`Queued "${target}" for Checker compliance sign-off.`);
    setTimeout(() => setStatusMessage(""), 3000);
  };

  const saveAllToStorage = () => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ rates, notices, banners, branchRows, approvals, auditLog })
      );
      setAuditLog((prev) => [
        {
          id: `AUD-${Math.floor(100 + Math.random() * 900)}`,
          timestamp: nowStamp(),
          actor: role,
          action: "Saved NBFI console snapshot",
          target: "localStorage",
        },
        ...prev,
      ]);
      setStatusMessage("All changes saved locally.");
      setTimeout(() => setStatusMessage(""), 3000);
    } catch {
      setStatusMessage("Unable to save to localStorage.");
    }
  };

  const resetDefaults = () => {
    localStorage.removeItem(STORAGE_KEY);
    setRates(interestRatesData.map((r) => ({ ...r })));
    setNotices(newsNoticesData.map((n) => ({ ...n, active: true })));
    setBanners(DEFAULT_BANNERS);
    setBranchRows(branches.map((b) => ({ ...b, status: "Operational" })));
    setApprovals(DEFAULT_APPROVALS);
    setAuditLog(DEFAULT_AUDIT);
    setRemarksMap({});
    setStatusMessage("Restored default NHFL configuration.");
    setTimeout(() => setStatusMessage(""), 3000);
  };

  const handleRateChange = (idx: number, field: "rateRange" | "effectiveDate", value: string) => {
    setRates((prev) => prev.map((r, i) => (i === idx ? { ...r, [field]: value } : r)));
  };

  const handleAddNotice = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newNoticeTitle.trim()) return;
    const item: NoticeRow = {
      id: `notice-${Date.now()}`,
      title: newNoticeTitle.trim(),
      category: newNoticeCat,
      date: new Date().toISOString().slice(0, 10),
      summary: newNoticeSummary.trim() || "Published via NHFL Content Management Console.",
      active: true,
    };
    setNotices((prev) => [item, ...prev]);
    queueRequest("Notice Board", `Publish circular: ${item.title}`, item.title);
    setNewNoticeTitle("");
    setNewNoticeSummary("");
  };

  const toggleNoticeActive = (n: NoticeRow) => {
    const nextState = !n.active;
    setNotices((prev) => prev.map((x) => (x.id === n.id ? { ...x, active: nextState } : x)));
    queueRequest(
      "Notice Board",
      `${nextState ? "Activate" : "Archive"} circular: ${n.title}`,
      n.id
    );
  };

  const toggleBannerActive = (b: BannerRow) => {
    const nextState = !b.active;
    setBanners((prev) => prev.map((x) => (x.id === b.id ? { ...x, active: nextState } : x)));
    queueRequest(
      "Hero Banners",
      `${nextState ? "Publish" : "Hide"} hero banner: ${b.title}`,
      b.id
    );
  };

  const toggleBranchStatus = (br: BranchRow) => {
    const nextStatus =
      br.status === "Operational" ? "Scheduled Maintenance" : "Operational";
    setBranchRows((prev) =>
      prev.map((x) => (x.id === br.id ? { ...x, status: nextStatus } : x))
    );
    queueRequest("Branch Directory", `Set ${br.name} status -> ${nextStatus}`, br.id);
  };

  const decideApproval = (id: string, decision: "Approved" | "Rejected") => {
    const remark = (remarksMap[id] || "").trim();
    if (!remark) return;
    setApprovals((prev) =>
      prev.map((a) => (a.id === id ? { ...a, status: decision, remark } : a))
    );
    setAuditLog((prev) => [
      {
        id: `AUD-${Math.floor(100 + Math.random() * 900)}`,
        timestamp: nowStamp(),
        actor: role,
        action: `${decision} change request`,
        target: id,
        remark,
      },
      ...prev,
    ]);
    setStatusMessage(`${id} marked ${decision}.`);
    setTimeout(() => setStatusMessage(""), 3000);
  };

  const exportCsvAudit = () => {
    const header = "ID,Timestamp,Actor,Action,Target,ComplianceRemark\n";
    const rows = auditLog
      .map((l) =>
        [l.id, l.timestamp, l.actor, l.action, l.target, l.remark || ""]
          .map((c) => `"${String(c).replace(/"/g, '""')}"`)
          .join(",")
      )
      .join("\n");
    const blob = new Blob([header + rows], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "nhfil-audit-log.csv";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const pendingCount = approvals.filter((a) => a.status === "Pending").length;
  const activeNoticesCount = notices.filter((n) => n.active).length;
  const liveBanners = banners.filter((b) => b.active);

  return (
    <div className="min-h-screen bg-[#F8FAFC] py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-6">
        {/* Console Header */}
        <div className="bg-[#040B16] text-white rounded-3xl p-6 sm:p-8 shadow-[0_20px_50px_rgba(4,11,22,0.16)]">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-2">
              <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-bold uppercase tracking-wider">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>
                  {lang === "bn"
                    ? "এনএইচএফআইএল অভ্যন্তরীণ কমপ্লায়েন্স কনসোল"
                    : "NHFL Institutional NBFI Command Console"}
                </span>
              </div>
              <h1 className="text-2xl sm:text-4xl font-black font-heading tracking-tight">
                {lang === "bn"
                  ? "কনটেন্ট, রেট ও কমপ্লায়েন্স ব্যবস্থাপনা"
                  : "Content, Rate & Compliance Console"}
              </h1>
              <p className="text-xs sm:text-sm text-slate-300 max-w-2xl">
                {lang === "bn"
                  ? "ইন্ডিকেটিভ রেট, সার্কুলার, হিরো ব্যানার ও শাখা তথ্য পরিচালনা করুন এবং মেকার-চেকার অনুমোদন লগ সংরক্ষণ করুন।"
                  : "Dual-control Maker–Checker governance with live public preview, mandatory compliance remarks, and Bangladesh Bank audit CSV export."}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <div className="flex items-center bg-white/10 rounded-full p-1 text-xs">
                {(["Maker (Operations)", "Checker (Compliance)"] as RoleMode[]).map((r) => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => setRole(r)}
                    className={`px-3 py-1.5 rounded-full font-bold transition-colors ${
                      role === r ? "bg-nhfil-blue text-white" : "text-slate-300 hover:text-white"
                    }`}
                  >
                    {r}
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={saveAllToStorage}
                className="inline-flex items-center space-x-1.5 px-4 py-2 rounded-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-bold uppercase tracking-wider transition-colors"
              >
                <Save className="w-3.5 h-3.5" />
                <span>Save</span>
              </button>
              <button
                type="button"
                onClick={exportCsvAudit}
                className="inline-flex items-center space-x-1.5 px-4 py-2 rounded-full bg-white/10 hover:bg-white/20 text-white text-xs font-bold transition-colors"
              >
                <Download className="w-3.5 h-3.5" />
                <span>CSV Audit</span>
              </button>
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center space-x-1.5 px-3.5 py-2 rounded-full bg-white/10 hover:bg-white/20 text-white text-xs font-bold transition-colors"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>Print</span>
              </button>
              <button
                type="button"
                onClick={resetDefaults}
                className="inline-flex items-center space-x-1 px-3 py-2 rounded-full bg-white/5 hover:bg-white/15 text-slate-300 text-xs font-bold"
                aria-label="Reset Defaults"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
              <Link
                href="/"
                className="inline-flex items-center space-x-1 px-3.5 py-2 rounded-full border border-white/20 text-slate-200 hover:text-white text-xs font-bold"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Public</span>
              </Link>
            </div>
          </div>

          {statusMessage && (
            <div className="mt-4 px-4 py-2.5 rounded-2xl bg-emerald-500/20 text-emerald-200 text-xs font-semibold">
              {statusMessage}
            </div>
          )}
        </div>

        {/* Executive KPI Bar */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: "Active Rate Schedules", value: rates.length, icon: <Percent className="w-4 h-4 text-nhfil-blue" /> },
            { label: "Pending Sign-Off", value: pendingCount, icon: <ClipboardCheck className="w-4 h-4 text-amber-600" /> },
            { label: "Published Circulars", value: activeNoticesCount, icon: <Bell className="w-4 h-4 text-emerald-600" /> },
            { label: "Audit Events", value: auditLog.length, icon: <Activity className="w-4 h-4 text-nhfil-navy" /> },
          ].map((kpi) => (
            <div
              key={kpi.label}
              className="bg-white rounded-3xl p-5 shadow-[0_8px_30px_rgb(0,0,0,0.04)] flex items-center justify-between"
            >
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  {kpi.label}
                </p>
                <p className="text-2xl font-black text-slate-900 font-heading mt-1 tabular-nums">
                  {kpi.value}
                </p>
              </div>
              <div className="w-10 h-10 rounded-2xl bg-slate-100 flex items-center justify-center">
                {kpi.icon}
              </div>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap gap-2">
          {[
            { id: "rates", label: "Interest Rates", icon: <Percent className="w-4 h-4" /> },
            { id: "notices", label: "Notice Board Circulars", icon: <Bell className="w-4 h-4" /> },
            { id: "banners", label: "Banners & Branches", icon: <Megaphone className="w-4 h-4" /> },
            {
              id: "audit",
              label: `Unified Maker–Checker (${pendingCount} Pending)`,
              icon: <ClipboardCheck className="w-4 h-4" />,
            },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id as AdminTab)}
              className={`inline-flex items-center space-x-2 px-4 py-2.5 rounded-full text-xs font-bold transition-all ${
                activeTab === tab.id
                  ? "bg-[#040B16] text-white shadow-md"
                  : "bg-white text-slate-700 shadow-[0_4px_16px_rgb(0,0,0,0.04)] hover:text-nhfil-blue"
              }`}
            >
              {tab.icon}
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        {/* Split-Screen Workspace: Left Controls (8 cols) + Right Live Preview (4 cols) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-8 space-y-6">
            {/* TAB 1: RATES */}
            {activeTab === "rates" && (
              <div className="bg-white rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] overflow-hidden">
                <div className="p-6 border-b border-slate-100 flex items-center justify-between">
                  <div>
                    <h2 className="text-lg font-bold text-slate-900 font-heading">
                      Indicative Loan &amp; Deposit Rate Schedule
                    </h2>
                    <p className="text-xs text-slate-500">
                      Edit inline and queue changes for Checker compliance sign-off.
                    </p>
                  </div>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-slate-50 text-slate-500 uppercase tracking-wider">
                      <tr>
                        <th className="px-5 py-3 font-bold">Product</th>
                        <th className="px-5 py-3 font-bold">Rate Range</th>
                        <th className="px-5 py-3 font-bold">Effective</th>
                        <th className="px-5 py-3 font-bold text-right">Workflow</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {rates.map((rate, idx) => (
                        <tr key={rate.productName} className="hover:bg-slate-50/70">
                          <td className="px-5 py-3.5 font-semibold text-slate-900">
                            {rate.productName}
                          </td>
                          <td className="px-5 py-3.5">
                            <input
                              type="text"
                              aria-label={`Rate range for ${rate.productName}`}
                              value={rate.rateRange}
                              onChange={(e) => handleRateChange(idx, "rateRange", e.target.value)}
                              className="w-36 px-2.5 py-1.5 rounded-xl bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-800"
                            />
                          </td>
                          <td className="px-5 py-3.5">
                            <input
                              type="text"
                              aria-label={`Effective date for ${rate.productName}`}
                              value={rate.effectiveDate}
                              onChange={(e) =>
                                handleRateChange(idx, "effectiveDate", e.target.value)
                              }
                              className="w-28 px-2.5 py-1.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-700"
                            />
                          </td>
                          <td className="px-5 py-3.5 text-right">
                            <button
                              type="button"
                              onClick={() =>
                                queueRequest(
                                  "Interest Rates",
                                  `${rate.productName}: ${rate.rateRange} (${rate.effectiveDate})`,
                                  rate.productName
                                )
                              }
                              className="px-3 py-1.5 rounded-full bg-nhfil-blue/10 hover:bg-nhfil-blue hover:text-white text-nhfil-blue font-bold text-[11px] transition-colors"
                            >
                              Queue
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* TAB 2: NOTICES */}
            {activeTab === "notices" && (
              <div className="space-y-6">
                <form
                  onSubmit={handleAddNotice}
                  className="bg-white rounded-3xl p-6 shadow-[0_8px_30px_rgb(0,0,0,0.04)] space-y-4"
                >
                  <h2 className="text-lg font-bold text-slate-900 font-heading flex items-center space-x-2">
                    <Plus className="w-4 h-4 text-nhfil-blue" />
                    <span>Publish New Circular</span>
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <input
                      type="text"
                      required
                      value={newNoticeTitle}
                      onChange={(e) => setNewNoticeTitle(e.target.value)}
                      placeholder="Circular title..."
                      className="sm:col-span-2 px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs"
                    />
                    <select
                      value={newNoticeCat}
                      onChange={(e) => setNewNoticeCat(e.target.value as NewsNoticeItem["category"])}
                      className="px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs"
                    >
                      <option value="Regulatory">Regulatory</option>
                      <option value="AGM & Dividend">AGM &amp; Dividend</option>
                      <option value="Product">Product</option>
                      <option value="CSR">CSR</option>
                      <option value="General">General</option>
                    </select>
                  </div>
                  <textarea
                    rows={2}
                    value={newNoticeSummary}
                    onChange={(e) => setNewNoticeSummary(e.target.value)}
                    placeholder="Summary for statutory disclosure..."
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs"
                  />
                  <button
                    type="submit"
                    className="px-5 py-2.5 rounded-full bg-[#040B16] text-white text-xs font-bold uppercase tracking-wider"
                  >
                    Add &amp; Queue Circular
                  </button>
                </form>

                <div className="bg-white rounded-3xl p-6 shadow-[0_8px_30px_rgb(0,0,0,0.04)] space-y-3">
                  {notices.map((n) => (
                    <div
                      key={n.id}
                      className="p-4 rounded-2xl bg-slate-50/70 flex items-center justify-between gap-3"
                    >
                      <div className="min-w-0">
                        <span className="text-[10px] font-bold uppercase text-nhfil-blue">
                          {n.category} · {n.date}
                        </span>
                        <p className="text-sm font-bold text-slate-900 truncate">{n.title}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => toggleNoticeActive(n)}
                        className={`px-3 py-1.5 rounded-full text-xs font-bold shrink-0 ${
                          n.active
                            ? "bg-emerald-100 text-emerald-700"
                            : "bg-slate-200 text-slate-600"
                        }`}
                      >
                        {n.active ? "Active" : "Archived"}
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* TAB 3: BANNERS & BRANCHES */}
            {activeTab === "banners" && (
              <div className="space-y-6">
                <div className="bg-white rounded-3xl p-6 shadow-[0_8px_30px_rgb(0,0,0,0.04)] space-y-4">
                  <h2 className="text-lg font-bold text-slate-900 font-heading flex items-center space-x-2">
                    <Megaphone className="w-4 h-4 text-nhfil-blue" />
                    <span>Homepage Hero Banners</span>
                  </h2>
                  {banners.map((b) => (
                    <div
                      key={b.id}
                      className="p-4 rounded-2xl bg-slate-50/70 flex items-center justify-between gap-3"
                    >
                      <input
                        type="text"
                        aria-label={`Banner title ${b.id}`}
                        value={b.title}
                        onChange={(e) =>
                          setBanners((prev) =>
                            prev.map((x) => (x.id === b.id ? { ...x, title: e.target.value } : x))
                          )
                        }
                        className="flex-1 px-3 py-2 rounded-xl bg-white border border-slate-200 text-xs font-bold text-slate-900"
                      />
                      <button
                        type="button"
                        onClick={() => toggleBannerActive(b)}
                        className={`px-3 py-1.5 rounded-full text-xs font-bold shrink-0 ${
                          b.active
                            ? "bg-emerald-100 text-emerald-700"
                            : "bg-slate-200 text-slate-600"
                        }`}
                      >
                        {b.active ? "Live" : "Hidden"}
                      </button>
                    </div>
                  ))}
                </div>

                <div className="bg-white rounded-3xl p-6 shadow-[0_8px_30px_rgb(0,0,0,0.04)] space-y-3">
                  <h2 className="text-lg font-bold text-slate-900 font-heading flex items-center space-x-2">
                    <Building2 className="w-4 h-4 text-nhfil-blue" />
                    <span>Branch Directory ({branchRows.length})</span>
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {branchRows.map((br) => (
                      <div
                        key={br.id}
                        className="p-3.5 rounded-2xl bg-slate-50/70 flex items-center justify-between gap-2"
                      >
                        <div className="min-w-0">
                          <p className="text-xs font-bold text-slate-900 truncate">{br.name}</p>
                          <p className="text-[11px] text-slate-500 truncate">{br.city}</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => toggleBranchStatus(br)}
                          className={`px-2.5 py-1 rounded-full text-[10px] font-bold shrink-0 ${
                            br.status === "Operational"
                              ? "bg-emerald-100 text-emerald-700"
                              : "bg-amber-100 text-amber-800"
                          }`}
                        >
                          {br.status}
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* TAB 4: UNIFIED MAKER-CHECKER & AUDIT */}
            {activeTab === "audit" && (
              <div className="space-y-6">
                <div className="bg-white rounded-3xl p-6 shadow-[0_8px_30px_rgb(0,0,0,0.04)] space-y-4">
                  <h2 className="text-lg font-bold text-slate-900 font-heading">
                    Unified Maker–Checker Approval Queue
                  </h2>
                  {approvals.map((item) => {
                    const remarkVal = remarksMap[item.id] || "";
                    const canDecide =
                      role === "Checker (Compliance)" && remarkVal.trim().length > 0;
                    return (
                      <div key={item.id} className="p-4 rounded-2xl bg-slate-50/70 space-y-2.5">
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-mono font-bold text-slate-500">
                            {item.id} · {item.section}
                          </span>
                          <span
                            className={`px-2.5 py-0.5 rounded-full font-bold text-[11px] ${
                              item.status === "Approved"
                                ? "bg-emerald-100 text-emerald-700"
                                : item.status === "Rejected"
                                ? "bg-rose-100 text-rose-700"
                                : "bg-amber-100 text-amber-800"
                            }`}
                          >
                            {item.status}
                          </span>
                        </div>
                        <p className="text-sm font-bold text-slate-900">{item.summary}</p>
                        {item.remark && (
                          <p className="text-xs text-slate-600 italic">
                            Compliance Remark: {item.remark}
                          </p>
                        )}
                        {item.status === "Pending" && (
                          <div className="space-y-2 pt-1">
                            <input
                              type="text"
                              placeholder="Mandatory compliance remark (required for Checker sign-off)..."
                              value={remarkVal}
                              onChange={(e) =>
                                setRemarksMap((prev) => ({ ...prev, [item.id]: e.target.value }))
                              }
                              className="w-full px-3 py-2 rounded-xl bg-white border border-slate-200 text-xs"
                            />
                            <div className="flex flex-wrap items-center gap-2">
                              <button
                                type="button"
                                disabled={!canDecide}
                                onClick={() => decideApproval(item.id, "Approved")}
                                className="inline-flex items-center space-x-1 px-3.5 py-1.5 rounded-full bg-emerald-600 disabled:opacity-40 text-white text-xs font-bold"
                              >
                                <CheckCircle2 className="w-3.5 h-3.5" />
                                <span>Approve</span>
                              </button>
                              <button
                                type="button"
                                disabled={!canDecide}
                                onClick={() => decideApproval(item.id, "Rejected")}
                                className="inline-flex items-center space-x-1 px-3.5 py-1.5 rounded-full bg-rose-600 disabled:opacity-40 text-white text-xs font-bold"
                              >
                                <XCircle className="w-3.5 h-3.5" />
                                <span>Reject</span>
                              </button>
                              {role !== "Checker (Compliance)" && (
                                <span className="text-[11px] text-amber-700 font-medium">
                                  Switch to Checker role to sign off
                                </span>
                              )}
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>

                <div className="bg-white rounded-3xl p-6 shadow-[0_8px_30px_rgb(0,0,0,0.04)] space-y-3">
                  <div className="flex items-center justify-between">
                    <h2 className="text-lg font-bold text-slate-900 font-heading flex items-center space-x-2">
                      <Clock className="w-4 h-4 text-nhfil-blue" />
                      <span>Immutable Audit Trail</span>
                    </h2>
                    <button
                      type="button"
                      onClick={exportCsvAudit}
                      className="text-xs font-bold text-nhfil-blue hover:underline inline-flex items-center space-x-1"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>Download CSV</span>
                    </button>
                  </div>
                  <div className="space-y-2 max-h-80 overflow-y-auto pr-1">
                    {auditLog.map((log) => (
                      <div key={log.id} className="p-3 rounded-2xl bg-slate-50 text-xs">
                        <div className="flex justify-between text-slate-400">
                          <span className="font-mono font-bold">{log.id}</span>
                          <span>{log.timestamp}</span>
                        </div>
                        <p className="font-bold text-slate-900 mt-0.5">{log.action}</p>
                        <p className="text-slate-600">
                          {log.target} · {log.actor}
                          {log.remark ? ` · "${log.remark}"` : ""}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* RIGHT COLUMN: LIVE SPLIT-SCREEN PUBLIC PREVIEW */}
          <aside className="lg:col-span-4 space-y-4">
            <div className="bg-white rounded-3xl p-6 shadow-[0_8px_30px_rgb(0,0,0,0.04)] space-y-5 sticky top-24">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <span className="inline-flex items-center space-x-1.5 text-xs font-bold uppercase tracking-wider text-nhfil-blue">
                  <Eye className="w-4 h-4" />
                  <span>Live Public Preview</span>
                </span>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700">
                  Synced
                </span>
              </div>

              {/* Hero Banner Preview */}
              <div className="rounded-2xl bg-[#040B16] text-white p-4 space-y-2">
                <span className="text-[10px] font-bold uppercase tracking-wider text-sky-300">
                  {liveBanners[0]?.badge || "Hero Banner"}
                </span>
                <p className="text-sm font-black font-heading leading-snug">
                  {liveBanners[0]?.title || "All banners hidden"}
                </p>
                <span className="inline-block px-3 py-1 rounded-full bg-nhfil-blue text-[10px] font-bold">
                  {liveBanners[0]?.ctaLabel || "Explore"}
                </span>
              </div>

              {/* Top Indicative Rates Preview */}
              <div className="space-y-2">
                <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  Published Indicative Rates
                </p>
                {rates.slice(0, 3).map((r) => (
                  <div
                    key={r.productName}
                    className="flex items-center justify-between text-xs p-2.5 rounded-xl bg-slate-50"
                  >
                    <span className="font-semibold text-slate-800 truncate pr-2">
                      {r.productName}
                    </span>
                    <span className="font-bold text-nhfil-blue shrink-0 tabular-nums">
                      {r.rateRange}
                    </span>
                  </div>
                ))}
              </div>

              {/* Active Circulars Preview */}
              <div className="space-y-2">
                <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  Active Notice Board ({activeNoticesCount})
                </p>
                {notices
                  .filter((n) => n.active)
                  .slice(0, 2)
                  .map((n) => (
                    <div key={n.id} className="p-2.5 rounded-xl bg-slate-50 text-xs">
                      <span className="text-[10px] font-bold text-emerald-700">{n.category}</span>
                      <p className="font-bold text-slate-900 line-clamp-1">{n.title}</p>
                    </div>
                  ))}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
