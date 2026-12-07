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
  LayoutDashboard,
  LogOut,
  Lock,
  KeyRound,
  UserCheck,
} from "lucide-react";

type AdminTab = "overview" | "rates" | "notices" | "banners" | "queue" | "audit";
type RoleMode = "Maker (Operations)" | "Checker (Compliance)";

interface OfficerSession {
  role: RoleMode;
  officerName: string;
  employeeId: string;
}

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

const STORAGE_KEY = "nhfil_admin_console_v3";
const AUTH_KEY = "nhfil_admin_auth_v1";
const DEMO_PASSCODE = "NHFL-2026";

const OFFICERS: Record<RoleMode, { officerName: string; employeeId: string }> = {
  "Maker (Operations)": { officerName: "Md. Tariqul Islam", employeeId: "NHFL-OP-114" },
  "Checker (Compliance)": { officerName: "Farzana Rahman", employeeId: "NHFL-CC-028" },
};

const DEFAULT_BANNERS: BannerRow[] = [
  {
    id: "banner-1",
    badge: "Specialized Home Loan Institution",
    title: "Finance Your Dream Home in Bangladesh — Up to 70% LTV",
    ctaLabel: "Pre-Qualify in 60s",
    active: true,
  },
  {
    id: "banner-2",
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
    requestedBy: "Md. Tariqul Islam (Maker)",
    requestedAt: "2026-03-10 10:15",
    status: "Pending",
  },
  {
    id: "APR-2026-040",
    section: "Notice Board",
    summary: "Publish Q1 2026 Unaudited Financial Statement Disclosure",
    requestedBy: "Md. Tariqul Islam (Maker)",
    requestedAt: "2026-03-08 14:40",
    status: "Approved",
    remark: "Verified against DSE/CSE filing ref #DSE-2026-19.",
  },
];

const DEFAULT_AUDIT: AuditEntry[] = [
  {
    id: "AUD-102",
    timestamp: "2026-03-10 10:15",
    actor: "Md. Tariqul Islam (Maker)",
    action: "Submitted rate schedule update",
    target: "Flat / Apartment Purchase Loan",
  },
  {
    id: "AUD-101",
    timestamp: "2026-03-08 15:02",
    actor: "Farzana Rahman (Checker)",
    action: "Approved circular publication",
    target: "APR-2026-040",
    remark: "Verified against DSE/CSE filing ref #DSE-2026-19.",
  },
];

export default function AdminConsolePage() {
  const { lang } = useLanguage();

  // Auth Gate State
  const [session, setSession] = useState<OfficerSession | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [loginRole, setLoginRole] = useState<RoleMode>("Maker (Operations)");
  const [passcode, setPasscode] = useState("");
  const [loginError, setLoginError] = useState("");

  // Console State
  const [activeTab, setActiveTab] = useState<AdminTab>("overview");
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
      const savedAuth = sessionStorage.getItem(AUTH_KEY);
      if (savedAuth) {
        const parsedAuth = JSON.parse(savedAuth) as OfficerSession;
        if (parsedAuth?.role && parsedAuth?.officerName) {
          setSession(parsedAuth);
        }
      }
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
      // ignore
    } finally {
      setAuthReady(true);
    }
  }, []);

  const performSignIn = (roleToUse: RoleMode, codeToCheck: string) => {
    if (codeToCheck.trim().toUpperCase() !== DEMO_PASSCODE) {
      setLoginError("Invalid staff passcode. Use demo passcode NHFL-2026.");
      return;
    }
    const meta = OFFICERS[roleToUse];
    const nextSession: OfficerSession = {
      role: roleToUse,
      officerName: meta.officerName,
      employeeId: meta.employeeId,
    };
    setSession(nextSession);
    setLoginError("");
    try {
      sessionStorage.setItem(AUTH_KEY, JSON.stringify(nextSession));
    } catch {
      // ignore
    }
  };

  const handleSignOut = () => {
    setSession(null);
    setPasscode("");
    try {
      sessionStorage.removeItem(AUTH_KEY);
    } catch {
      // ignore
    }
  };

  const nowStamp = () => new Date().toISOString().slice(0, 16).replace("T", " ");
  const actorLabel = session ? `${session.officerName} (${session.role.split(" ")[0]})` : "Officer";

  const queueRequest = (
    section: ApprovalItem["section"],
    summary: string,
    target: string
  ) => {
    const req: ApprovalItem = {
      id: `APR-${Math.floor(100 + Math.random() * 900)}`,
      section,
      summary,
      requestedBy: actorLabel,
      requestedAt: nowStamp(),
      status: "Pending",
    };
    const logEntry: AuditEntry = {
      id: `AUD-${Math.floor(100 + Math.random() * 900)}`,
      timestamp: nowStamp(),
      actor: actorLabel,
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
          actor: actorLabel,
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
        actor: actorLabel,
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

  // AUTHENTICATION GATE (D1)
  if (!authReady) {
    return (
      <div className="min-h-screen bg-[#0B1220] flex items-center justify-center text-slate-400 text-sm">
        Verifying Staff Session...
      </div>
    );
  }

  if (!session) {
    return (
      <div className="min-h-screen bg-[#0B1220] text-white flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-md bg-[#111A2E] border border-white/10 rounded-3xl p-8 shadow-2xl space-y-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="p-1.5 bg-white/95 rounded-xl shrink-0">
                <img src="/assets/nhf-logo-full.png" alt="NHFIL" className="h-7 w-auto object-contain" />
              </div>
              <div>
                <p className="text-sm font-black tracking-tight">NHFIL Staff Portal</p>
                <p className="text-[11px] text-sky-400 font-semibold uppercase tracking-wider">
                  Internal NBFI Operations
                </p>
              </div>
            </div>
            <span className="p-2 rounded-full bg-white/5 text-sky-400">
              <Lock className="w-4 h-4" />
            </span>
          </div>

          <div className="space-y-1">
            <h1 className="text-2xl font-black font-heading">Staff Sign-In Required</h1>
            <p className="text-xs text-slate-400 leading-relaxed">
              Dual-control authentication required for rate schedules, circulars, and Maker–Checker compliance approvals.
            </p>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              performSignIn(loginRole, passcode);
            }}
            className="space-y-4"
          >
            <div className="space-y-2">
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-300">
                Select Officer Role
              </label>
              <div className="grid grid-cols-1 gap-2">
                {(["Maker (Operations)", "Checker (Compliance)"] as RoleMode[]).map((r) => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => setLoginRole(r)}
                    className={`p-3 rounded-2xl border text-left text-xs transition-all flex items-center justify-between ${
                      loginRole === r
                        ? "bg-[#009fe1]/20 border-[#009fe1] text-white"
                        : "bg-white/5 border-white/10 text-slate-300 hover:bg-white/10"
                    }`}
                  >
                    <div>
                      <p className="font-bold">{r}</p>
                      <p className="text-[11px] text-slate-400">
                        {OFFICERS[r].officerName} · {OFFICERS[r].employeeId}
                      </p>
                    </div>
                    <UserCheck className="w-4 h-4 text-[#009fe1]" />
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="staffPasscode" className="block text-[11px] font-bold uppercase tracking-wider text-slate-300">
                Staff Passcode
              </label>
              <div className="relative">
                <KeyRound className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                <input
                  id="staffPasscode"
                  type="password"
                  value={passcode}
                  onChange={(e) => setPasscode(e.target.value)}
                  placeholder="Enter NHFL-2026"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#0B1220] border border-white/15 text-sm text-white focus:outline-none focus:border-[#009fe1]"
                />
              </div>
              {loginError && <p className="text-xs text-rose-400 font-semibold">{loginError}</p>}
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-full bg-[#009fe1] hover:bg-sky-400 text-white text-xs font-bold uppercase tracking-wider transition-colors shadow-lg"
            >
              Authenticate &amp; Open Console
            </button>
          </form>

          <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-2 text-xs">
            <button
              type="button"
              onClick={() => {
                setPasscode(DEMO_PASSCODE);
                performSignIn(loginRole, DEMO_PASSCODE);
              }}
              className="text-sky-400 hover:underline font-semibold"
            >
              Demo Sign-In ({DEMO_PASSCODE})
            </button>
            <Link href="/" className="text-slate-400 hover:text-white inline-flex items-center space-x-1">
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Public Portal</span>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const navItems: { id: AdminTab; label: string; icon: React.ReactNode }[] = [
    { id: "overview", label: "Overview", icon: <LayoutDashboard className="w-4 h-4" /> },
    { id: "rates", label: "Rate Schedules", icon: <Percent className="w-4 h-4" /> },
    { id: "notices", label: "Notice Circulars", icon: <Bell className="w-4 h-4" /> },
    { id: "banners", label: "Banners & Branches", icon: <Megaphone className="w-4 h-4" /> },
    { id: "queue", label: `Maker–Checker (${pendingCount})`, icon: <ClipboardCheck className="w-4 h-4" /> },
    { id: "audit", label: "BB Audit Log", icon: <Clock className="w-4 h-4" /> },
  ];

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col lg:flex-row">
      {/* Dedicated Dark Institutional Left Sidebar (#0B1220) */}
      <aside className="lg:w-64 shrink-0 bg-[#0B1220] text-slate-300 flex flex-col justify-between p-5 border-b lg:border-b-0 lg:border-r border-white/10">
        <div className="space-y-6">
          <div className="flex items-center space-x-3 pb-4 border-b border-white/10">
            <div className="p-1.5 bg-white/95 rounded-xl shrink-0">
              <img src="/assets/nhf-logo-emblem.png" alt="NHFIL" className="h-6 w-auto object-contain" />
            </div>
            <div>
              <p className="text-sm font-black text-white leading-tight">NHFL NBFI</p>
              <p className="text-[10px] font-bold uppercase tracking-wider text-[#009fe1]">
                Command Console
              </p>
            </div>
          </div>

          <nav className="flex lg:flex-col gap-1.5 overflow-x-auto pb-1 lg:pb-0" aria-label="Admin Navigation">
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveTab(item.id)}
                className={`flex items-center space-x-2.5 px-3.5 py-2.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                  activeTab === item.id
                    ? "bg-[#009fe1] text-white shadow-md"
                    : "text-slate-300 hover:bg-white/5 hover:text-white"
                }`}
              >
                {item.icon}
                <span>{item.label}</span>
              </button>
            ))}
          </nav>
        </div>

        <div className="hidden lg:flex flex-col gap-2 pt-6 border-t border-white/10">
          <Link
            href="/"
            className="flex items-center space-x-2 px-3.5 py-2 rounded-xl text-xs font-semibold text-slate-300 hover:bg-white/5 hover:text-white"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Public Portal</span>
          </Link>
          <button
            type="button"
            onClick={handleSignOut}
            className="flex items-center space-x-2 px-3.5 py-2 rounded-xl text-xs font-semibold text-rose-300 hover:bg-rose-500/10 text-left"
          >
            <LogOut className="w-4 h-4" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Console Workspace */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Top Officer Identity Bar */}
        <header className="bg-white border-b border-slate-200 px-6 py-4 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-xl sm:text-2xl font-black text-slate-900 font-heading">
              {lang === "bn"
                ? "কনটেন্ট, রেট ও কমপ্লায়েন্স ব্যবস্থাপনা"
                : "Content, Rate & Compliance Console"}
            </h1>
            <p className="text-xs text-slate-500">
              Signed in as <strong className="text-slate-900">{session.officerName}</strong> ({session.employeeId}) ·{" "}
              <span className="text-[#009fe1] font-bold">{session.role}</span>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => {
                const nextRole: RoleMode =
                  session.role === "Maker (Operations)"
                    ? "Checker (Compliance)"
                    : "Maker (Operations)";
                const meta = OFFICERS[nextRole];
                const updated: OfficerSession = {
                  role: nextRole,
                  officerName: meta.officerName,
                  employeeId: meta.employeeId,
                };
                setSession(updated);
                try {
                  sessionStorage.setItem(AUTH_KEY, JSON.stringify(updated));
                } catch {}
              }}
              className="px-3.5 py-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold"
            >
              Switch Role
            </button>
            <button
              type="button"
              onClick={saveAllToStorage}
              className="inline-flex items-center space-x-1.5 px-4 py-2 rounded-full bg-[#009fe1] hover:bg-sky-500 text-white text-xs font-bold"
            >
              <Save className="w-3.5 h-3.5" />
              <span>Save</span>
            </button>
            <button
              type="button"
              onClick={exportCsvAudit}
              className="inline-flex items-center space-x-1.5 px-4 py-2 rounded-full bg-[#0B1220] text-white text-xs font-bold"
            >
              <Download className="w-3.5 h-3.5" />
              <span>CSV Audit</span>
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center space-x-1.5 px-3.5 py-2 rounded-full bg-slate-100 text-slate-700 text-xs font-bold"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print</span>
            </button>
            <button
              type="button"
              onClick={resetDefaults}
              aria-label="Reset Defaults"
              className="p-2 rounded-full bg-slate-100 text-slate-600 hover:text-slate-900"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={handleSignOut}
              className="lg:hidden px-3 py-2 rounded-full bg-rose-50 text-rose-600 text-xs font-bold"
            >
              Sign Out
            </button>
          </div>
        </header>

        <div className="p-6 space-y-6 max-w-7xl w-full mx-auto">
          {statusMessage && (
            <div className="px-4 py-2.5 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold">
              {statusMessage}
            </div>
          )}

          {/* Executive KPI Bar */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { label: "Active Rate Schedules", value: rates.length, icon: <Percent className="w-4 h-4 text-[#009fe1]" /> },
              { label: "Pending Sign-Off", value: pendingCount, icon: <ClipboardCheck className="w-4 h-4 text-amber-600" /> },
              { label: "Published Circulars", value: activeNoticesCount, icon: <Bell className="w-4 h-4 text-emerald-600" /> },
              { label: "Audit Events", value: auditLog.length, icon: <Activity className="w-4 h-4 text-slate-900" /> },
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

          {/* Split-Screen Workspace */}
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
            <div className="xl:col-span-8 space-y-6">
              {/* OVERVIEW & RATES */}
              {(activeTab === "overview" || activeTab === "rates") && (
                <div className="bg-white rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] overflow-hidden">
                  <div className="p-6 border-b border-slate-100 flex items-center justify-between">
                    <div>
                      <h2 className="text-lg font-bold text-slate-900 font-heading">
                        Indicative Loan &amp; Deposit Rate Schedule
                      </h2>
                      <p className="text-xs text-slate-500">
                        Edit rate bands inline (zero clipping) and queue for Checker compliance sign-off.
                      </p>
                    </div>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs">
                      <thead className="bg-slate-50 text-slate-500 uppercase tracking-wider">
                        <tr>
                          <th className="px-5 py-3 font-bold">Product</th>
                          <th className="px-5 py-3 font-bold min-w-[260px]">Rate Range</th>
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
                            <td className="px-5 py-3.5 min-w-[260px]">
                              <input
                                type="text"
                                aria-label={`Rate range for ${rate.productName}`}
                                value={rate.rateRange}
                                onChange={(e) => handleRateChange(idx, "rateRange", e.target.value)}
                                className="w-full min-w-[240px] px-3 py-1.5 rounded-xl bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-800"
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
                                className="w-32 px-2.5 py-1.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-700"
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
                                className="px-3.5 py-1.5 rounded-full bg-[#009fe1]/10 hover:bg-[#009fe1] hover:text-white text-[#009fe1] font-bold text-[11px] transition-colors"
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

              {/* NOTICES */}
              {activeTab === "notices" && (
                <div className="space-y-6">
                  <form
                    onSubmit={handleAddNotice}
                    className="bg-white rounded-3xl p-6 shadow-[0_8px_30px_rgb(0,0,0,0.04)] space-y-4"
                  >
                    <h2 className="text-lg font-bold text-slate-900 font-heading flex items-center space-x-2">
                      <Plus className="w-4 h-4 text-[#009fe1]" />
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
                      className="px-5 py-2.5 rounded-full bg-[#009fe1] text-white text-xs font-bold uppercase tracking-wider"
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
                          <span className="text-[10px] font-bold uppercase text-[#009fe1]">
                            {n.category} · {n.date}
                          </span>
                          <p className="text-sm font-bold text-slate-900 truncate">{n.title}</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => toggleNoticeActive(n)}
                          className={`px-3 py-1.5 rounded-full text-xs font-bold shrink-0 ${
                            n.active ? "bg-emerald-100 text-emerald-700" : "bg-slate-200 text-slate-600"
                          }`}
                        >
                          {n.active ? "Active" : "Archived"}
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* BANNERS & BRANCHES */}
              {activeTab === "banners" && (
                <div className="space-y-6">
                  <div className="bg-white rounded-3xl p-6 shadow-[0_8px_30px_rgb(0,0,0,0.04)] space-y-4">
                    <h2 className="text-lg font-bold text-slate-900 font-heading flex items-center space-x-2">
                      <Megaphone className="w-4 h-4 text-[#009fe1]" />
                      <span>Homepage Hero Announcements</span>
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
                            b.active ? "bg-emerald-100 text-emerald-700" : "bg-slate-200 text-slate-600"
                          }`}
                        >
                          {b.active ? "Live" : "Hidden"}
                        </button>
                      </div>
                    ))}
                  </div>

                  <div className="bg-white rounded-3xl p-6 shadow-[0_8px_30px_rgb(0,0,0,0.04)] space-y-3">
                    <h2 className="text-lg font-bold text-slate-900 font-heading flex items-center space-x-2">
                      <Building2 className="w-4 h-4 text-[#009fe1]" />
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

              {/* UNIFIED MAKER-CHECKER QUEUE */}
              {(activeTab === "overview" || activeTab === "queue") && (
                <div className="bg-white rounded-3xl p-6 shadow-[0_8px_30px_rgb(0,0,0,0.04)] space-y-4">
                  <h2 className="text-lg font-bold text-slate-900 font-heading">
                    Unified Maker–Checker Approval Queue
                  </h2>
                  {approvals.map((item) => {
                    const remarkVal = remarksMap[item.id] || "";
                    const canDecide =
                      session.role === "Checker (Compliance)" && remarkVal.trim().length > 0;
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
                              {session.role !== "Checker (Compliance)" && (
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
              )}

              {/* AUDIT TRAIL */}
              {(activeTab === "overview" || activeTab === "audit") && (
                <div className="bg-white rounded-3xl p-6 shadow-[0_8px_30px_rgb(0,0,0,0.04)] space-y-3">
                  <div className="flex items-center justify-between">
                    <h2 className="text-lg font-bold text-slate-900 font-heading flex items-center space-x-2">
                      <Clock className="w-4 h-4 text-[#009fe1]" />
                      <span>Bangladesh Bank Immutable Audit Log</span>
                    </h2>
                    <button
                      type="button"
                      onClick={exportCsvAudit}
                      className="text-xs font-bold text-[#009fe1] hover:underline inline-flex items-center space-x-1"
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
              )}
            </div>

            {/* RIGHT COLUMN: LIVE SPLIT-SCREEN PUBLIC PREVIEW */}
            <aside className="xl:col-span-4 space-y-4">
              <div className="bg-white rounded-3xl p-6 shadow-[0_8px_30px_rgb(0,0,0,0.04)] space-y-5 sticky top-6">
                <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                  <span className="inline-flex items-center space-x-1.5 text-xs font-bold uppercase tracking-wider text-[#009fe1]">
                    <Eye className="w-4 h-4" />
                    <span>Live Public Preview</span>
                  </span>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700">
                    Synced
                  </span>
                </div>

                <div className="rounded-2xl bg-[#040B16] text-white p-4 space-y-2">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-sky-300">
                    {liveBanners[0]?.badge || "Hero Banner"}
                  </span>
                  <p className="text-sm font-black font-heading leading-snug">
                    {liveBanners[0]?.title || "All banners hidden"}
                  </p>
                  <span className="inline-block px-3 py-1 rounded-full bg-[#009fe1] text-[10px] font-bold">
                    {liveBanners[0]?.ctaLabel || "Explore"}
                  </span>
                </div>

                <div className="space-y-2">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    Published Indicative Rates
                  </p>
                  {rates.slice(0, 3).map((r) => (
                    <div
                      key={r.productName}
                      className="flex items-center justify-between gap-2 text-xs p-2.5 rounded-xl bg-slate-50"
                    >
                      <span className="font-semibold text-slate-800 truncate">
                        {r.productName}
                      </span>
                      <span className="font-bold text-[#009fe1] shrink-0 tabular-nums">
                        {r.rateRange}
                      </span>
                    </div>
                  ))}
                </div>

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
    </div>
  );
}
