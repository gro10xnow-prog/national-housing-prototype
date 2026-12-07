"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { interestRatesData, RateItem } from "@/data/rates";
import { newsNoticesData, NewsNoticeItem } from "@/data/news";
import { branches, Branch } from "@/data/branches";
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
  section: string;
  summary: string;
  requestedBy: string;
  requestedAt: string;
  status: "Pending" | "Approved" | "Rejected";
}

interface AuditEntry {
  id: string;
  timestamp: string;
  actor: string;
  action: string;
  target: string;
}

const STORAGE_KEY = "nhfil_admin_console_v1";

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
  },
];

export default function AdminConsolePage() {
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
  const [statusMessage, setStatusMessage] = useState<string>("");

  // New Notice Form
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

  const nowStamp = () => {
    const d = new Date();
    return d.toISOString().slice(0, 16).replace("T", " ");
  };

  const appendAudit = (action: string, target: string, nextApprovals?: ApprovalItem[]) => {
    const entry: AuditEntry = {
      id: `AUD-${Math.floor(100 + Math.random() * 900)}`,
      timestamp: nowStamp(),
      actor: role,
      action,
      target,
    };
    setAuditLog((prev) => [entry, ...prev]);
    if (nextApprovals) setApprovals(nextApprovals);
  };

  const saveAllToStorage = () => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ rates, notices, banners, branchRows, approvals, auditLog })
      );
      appendAudit("Saved console state to localStorage", "NHFL CMS Console");
      setStatusMessage("All changes saved locally.");
      setTimeout(() => setStatusMessage(""), 3000);
    } catch {
      setStatusMessage("Unable to persist to localStorage.");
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
    setStatusMessage("Restored default NHFL configuration.");
    setTimeout(() => setStatusMessage(""), 3000);
  };

  const handleRateChange = (idx: number, field: "rateRange" | "effectiveDate", value: string) => {
    setRates((prev) => prev.map((r, i) => (i === idx ? { ...r, [field]: value } : r)));
  };

  const queueRateApproval = (rate: RateItem) => {
    const item: ApprovalItem = {
      id: `APR-${Math.floor(100 + Math.random() * 900)}`,
      section: "Interest Rates",
      summary: `${rate.productName}: ${rate.rateRange} (${rate.effectiveDate})`,
      requestedBy: role,
      requestedAt: nowStamp(),
      status: "Pending",
    };
    const next = [item, ...approvals];
    setApprovals(next);
    appendAudit("Queued rate change for Checker approval", rate.productName, next);
    setStatusMessage(`Queued ${rate.productName} for Checker sign-off.`);
    setTimeout(() => setStatusMessage(""), 3000);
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
    appendAudit("Added regulatory notice", item.title);
    setNewNoticeTitle("");
    setNewNoticeSummary("");
    setStatusMessage("Notice added.");
    setTimeout(() => setStatusMessage(""), 3000);
  };

  const toggleNoticeActive = (id: string) => {
    setNotices((prev) =>
      prev.map((n) => (n.id === id ? { ...n, active: !n.active } : n))
    );
    appendAudit("Toggled notice visibility", id);
  };

  const toggleBannerActive = (id: string) => {
    setBanners((prev) =>
      prev.map((b) => (b.id === id ? { ...b, active: !b.active } : b))
    );
    appendAudit("Toggled hero banner status", id);
  };

  const toggleBranchStatus = (id: string) => {
    setBranchRows((prev) =>
      prev.map((b) =>
        b.id === id
          ? {
              ...b,
              status: b.status === "Operational" ? "Scheduled Maintenance" : "Operational",
            }
          : b
      )
    );
    appendAudit("Updated branch operational status", id);
  };

  const decideApproval = (id: string, decision: "Approved" | "Rejected") => {
    const next = approvals.map((a) => (a.id === id ? { ...a, status: decision } : a));
    setApprovals(next);
    appendAudit(`${decision} change request`, id, next);
  };

  const pendingCount = approvals.filter((a) => a.status === "Pending").length;

  return (
    <div className="min-h-screen bg-slate-50 py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
        {/* Top Console Header */}
        <div className="bg-nhfil-navy text-white rounded-2xl p-6 sm:p-8 shadow-lg border border-slate-800">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-2">
              <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 text-xs font-bold uppercase tracking-wider">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>NHFL Internal Operations &amp; Compliance Console</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-black font-heading tracking-tight">
                Content &amp; Rate Management Console
              </h1>
              <p className="text-xs sm:text-sm text-slate-300 max-w-2xl">
                Manage indicative loan &amp; deposit rates, regulatory notice board circulars, hero banners, branch directory status, and Maker–Checker approvals.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="flex items-center bg-slate-900/80 border border-slate-700 rounded-xl p-1 text-xs">
                {(["Maker (Operations)", "Checker (Compliance)"] as RoleMode[]).map((r) => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => setRole(r)}
                    className={`px-3 py-1.5 rounded-lg font-bold transition-colors ${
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
                className="inline-flex items-center space-x-1.5 px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-slate-950 text-xs font-bold uppercase tracking-wider transition-colors"
              >
                <Save className="w-4 h-4" />
                <span>Save Changes</span>
              </button>
              <button
                type="button"
                onClick={resetDefaults}
                className="inline-flex items-center space-x-1.5 px-3.5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset</span>
              </button>
              <Link
                href="/"
                className="inline-flex items-center space-x-1.5 px-3.5 py-2.5 rounded-xl border border-slate-600 text-slate-200 hover:text-white text-xs font-bold"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Public Site</span>
              </Link>
            </div>
          </div>

          {statusMessage && (
            <div className="mt-4 px-4 py-2.5 rounded-xl bg-emerald-500/20 border border-emerald-400/40 text-emerald-200 text-xs font-semibold">
              {statusMessage}
            </div>
          )}
        </div>

        {/* Tab Navigation */}
        <div className="flex flex-wrap gap-2">
          {[
            { id: "rates", label: "Interest Rates", icon: <Percent className="w-4 h-4" /> },
            { id: "notices", label: "Notice Board Circulars", icon: <Bell className="w-4 h-4" /> },
            { id: "banners", label: "Banners & Branches", icon: <Megaphone className="w-4 h-4" /> },
            {
              id: "audit",
              label: `Maker–Checker & Audit (${pendingCount} Pending)`,
              icon: <ClipboardCheck className="w-4 h-4" />,
            },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id as AdminTab)}
              className={`inline-flex items-center space-x-2 px-4 py-2.5 rounded-xl text-xs font-bold border transition-all ${
                activeTab === tab.id
                  ? "bg-nhfil-navy text-white border-nhfil-navy shadow-sm"
                  : "bg-white text-slate-700 border-slate-200 hover:border-nhfil-blue"
              }`}
            >
              {tab.icon}
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        {/* TAB 1: INTEREST RATES */}
        {activeTab === "rates" && (
          <div className="bg-white rounded-2xl border border-slate-200 shadow-card overflow-hidden">
            <div className="p-6 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h2 className="text-lg font-bold text-slate-900 font-heading">
                  Loan &amp; Deposit Indicative Rate Schedule
                </h2>
                <p className="text-xs text-slate-500">
                  Edit rate bands inline and queue changes for Maker–Checker compliance sign-off.
                </p>
              </div>
              <span className="text-xs font-semibold text-slate-500">{rates.length} Products</span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 text-slate-500 uppercase tracking-wider border-b border-slate-200">
                  <tr>
                    <th className="px-5 py-3 font-bold">Product</th>
                    <th className="px-5 py-3 font-bold">Category</th>
                    <th className="px-5 py-3 font-bold">Rate Range</th>
                    <th className="px-5 py-3 font-bold">Effective Date</th>
                    <th className="px-5 py-3 font-bold text-right">Workflow</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {rates.map((rate, idx) => (
                    <tr key={rate.productName} className="hover:bg-slate-50/70">
                      <td className="px-5 py-3.5 font-semibold text-slate-900">
                        {rate.productName}
                      </td>
                      <td className="px-5 py-3.5 uppercase text-[11px] text-slate-500">
                        {rate.category}
                      </td>
                      <td className="px-5 py-3.5">
                        <input
                          type="text"
                          aria-label={`Rate range for ${rate.productName}`}
                          value={rate.rateRange}
                          onChange={(e) => handleRateChange(idx, "rateRange", e.target.value)}
                          className="w-40 px-2.5 py-1.5 rounded-lg border border-slate-200 text-xs font-semibold text-slate-800 focus:outline-none focus:border-nhfil-blue"
                        />
                      </td>
                      <td className="px-5 py-3.5">
                        <input
                          type="text"
                          aria-label={`Effective date for ${rate.productName}`}
                          value={rate.effectiveDate}
                          onChange={(e) => handleRateChange(idx, "effectiveDate", e.target.value)}
                          className="w-32 px-2.5 py-1.5 rounded-lg border border-slate-200 text-xs text-slate-700 focus:outline-none focus:border-nhfil-blue"
                        />
                      </td>
                      <td className="px-5 py-3.5 text-right">
                        <button
                          type="button"
                          onClick={() => queueRateApproval(rate)}
                          className="px-3 py-1.5 rounded-lg bg-nhfil-blue/10 hover:bg-nhfil-blue hover:text-white text-nhfil-blue font-bold text-[11px] transition-colors"
                        >
                          Queue Approval
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 2: NOTICE BOARD CIRCULARS */}
        {activeTab === "notices" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <form
              onSubmit={handleAddNotice}
              className="lg:col-span-4 bg-white rounded-2xl border border-slate-200 p-6 shadow-card space-y-4 self-start"
            >
              <h2 className="text-lg font-bold text-slate-900 font-heading flex items-center space-x-2">
                <Plus className="w-4 h-4 text-nhfil-blue" />
                <span>Publish New Circular</span>
              </h2>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Circular Title</label>
                <input
                  type="text"
                  required
                  value={newNoticeTitle}
                  onChange={(e) => setNewNoticeTitle(e.target.value)}
                  placeholder="e.g., Q2 2026 Dividend Declaration Notice"
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-nhfil-blue"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Category</label>
                <select
                  value={newNoticeCat}
                  onChange={(e) => setNewNoticeCat(e.target.value as NewsNoticeItem["category"])}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-nhfil-blue"
                >
                  <option value="Regulatory">Regulatory</option>
                  <option value="AGM & Dividend">AGM &amp; Dividend</option>
                  <option value="Product">Product</option>
                  <option value="CSR">CSR</option>
                  <option value="General">General</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Summary</label>
                <textarea
                  rows={3}
                  value={newNoticeSummary}
                  onChange={(e) => setNewNoticeSummary(e.target.value)}
                  placeholder="Brief circular summary for public disclosure..."
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-nhfil-blue"
                />
              </div>
              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-nhfil-navy hover:bg-nhfil-navy-light text-white text-xs font-bold uppercase tracking-wider transition-colors"
              >
                Add Circular
              </button>
            </form>

            <div className="lg:col-span-8 bg-white rounded-2xl border border-slate-200 p-6 shadow-card space-y-3">
              <h2 className="text-lg font-bold text-slate-900 font-heading mb-2">
                Active &amp; Archived Notices ({notices.length})
              </h2>
              {notices.map((n) => (
                <div
                  key={n.id}
                  className="p-4 rounded-xl border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div>
                    <div className="flex items-center space-x-2 text-[11px] mb-1">
                      <span className="px-2 py-0.5 rounded-full bg-slate-100 font-bold text-slate-700">
                        {n.category}
                      </span>
                      <span className="text-slate-400">{n.date}</span>
                    </div>
                    <p className="text-sm font-bold text-slate-900">{n.title}</p>
                    <p className="text-xs text-slate-500 mt-0.5 line-clamp-2">{n.summary}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => toggleNoticeActive(n.id)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold shrink-0 border transition-colors ${
                      n.active
                        ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                        : "bg-slate-100 text-slate-500 border-slate-200"
                    }`}
                  >
                    {n.active ? "Active" : "Archived"}
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 3: BANNERS & BRANCH DIRECTORY */}
        {activeTab === "banners" && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-card space-y-4">
              <h2 className="text-lg font-bold text-slate-900 font-heading flex items-center space-x-2">
                <Megaphone className="w-4 h-4 text-nhfil-blue" />
                <span>Homepage Hero Banners</span>
              </h2>
              {banners.map((b) => (
                <div
                  key={b.id}
                  className="p-4 rounded-xl border border-slate-200 flex items-start justify-between gap-4"
                >
                  <div className="space-y-1 flex-1">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-nhfil-blue">
                      {b.badge}
                    </span>
                    <input
                      type="text"
                      aria-label={`Banner title ${b.id}`}
                      value={b.title}
                      onChange={(e) =>
                        setBanners((prev) =>
                          prev.map((x) => (x.id === b.id ? { ...x, title: e.target.value } : x))
                        )
                      }
                      className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 text-xs font-bold text-slate-900"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={() => toggleBannerActive(b.id)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold shrink-0 border ${
                      b.active
                        ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                        : "bg-slate-100 text-slate-500 border-slate-200"
                    }`}
                  >
                    {b.active ? "Live" : "Hidden"}
                  </button>
                </div>
              ))}
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-card space-y-4">
              <h2 className="text-lg font-bold text-slate-900 font-heading flex items-center space-x-2">
                <Building2 className="w-4 h-4 text-nhfil-blue" />
                <span>Branch Directory ({branchRows.length})</span>
              </h2>
              <div className="space-y-3 max-h-[420px] overflow-y-auto pr-1">
                {branchRows.map((br) => (
                  <div
                    key={br.id}
                    className="p-3.5 rounded-xl border border-slate-200 flex items-center justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-bold text-slate-900 truncate">{br.name}</p>
                      <p className="text-xs text-slate-500 truncate">
                        {br.city} · {br.phone}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => toggleBranchStatus(br.id)}
                      className={`px-2.5 py-1 rounded-lg text-[11px] font-bold shrink-0 border ${
                        br.status === "Operational"
                          ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                          : "bg-amber-50 text-amber-700 border-amber-200"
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

        {/* TAB 4: MAKER-CHECKER QUEUE & AUDIT TRAIL */}
        {activeTab === "audit" && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-card space-y-4">
              <h2 className="text-lg font-bold text-slate-900 font-heading">
                Maker–Checker Approval Queue
              </h2>
              {approvals.map((item) => (
                <div
                  key={item.id}
                  className="p-4 rounded-xl border border-slate-200 space-y-2.5"
                >
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-mono font-bold text-slate-500">{item.id}</span>
                    <span
                      className={`px-2 py-0.5 rounded-full font-bold text-[11px] ${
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
                  <p className="text-xs text-slate-500">
                    {item.section} · Requested by {item.requestedBy} at {item.requestedAt}
                  </p>
                  {item.status === "Pending" && (
                    <div className="flex items-center space-x-2 pt-1">
                      <button
                        type="button"
                        disabled={role !== "Checker (Compliance)"}
                        onClick={() => decideApproval(item.id, "Approved")}
                        className="inline-flex items-center space-x-1 px-3 py-1.5 rounded-lg bg-emerald-600 disabled:opacity-40 text-white text-xs font-bold"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>Approve</span>
                      </button>
                      <button
                        type="button"
                        disabled={role !== "Checker (Compliance)"}
                        onClick={() => decideApproval(item.id, "Rejected")}
                        className="inline-flex items-center space-x-1 px-3 py-1.5 rounded-lg bg-rose-600 disabled:opacity-40 text-white text-xs font-bold"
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
                  )}
                </div>
              ))}
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-card space-y-4">
              <h2 className="text-lg font-bold text-slate-900 font-heading flex items-center space-x-2">
                <Clock className="w-4 h-4 text-nhfil-blue" />
                <span>Immutable Audit Trail</span>
              </h2>
              <div className="space-y-2.5 max-h-[420px] overflow-y-auto pr-1">
                {auditLog.map((log) => (
                  <div
                    key={log.id}
                    className="p-3 rounded-xl bg-slate-50 border border-slate-200/80 text-xs"
                  >
                    <div className="flex items-center justify-between text-slate-400 mb-1">
                      <span className="font-mono font-semibold">{log.id}</span>
                      <span>{log.timestamp}</span>
                    </div>
                    <p className="font-bold text-slate-900">{log.action}</p>
                    <p className="text-slate-600">
                      Target: {log.target} · Actor: {log.actor}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
