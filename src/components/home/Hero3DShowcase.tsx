"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Building2, Sparkles, ShieldCheck, ArrowRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

type PresetId = "apartment" | "villa" | "shariah";

interface PresetConfig {
  id: PresetId;
  labelEn: string;
  labelBn: string;
  ltvEn: string;
  ltvBn: string;
  rateEn: string;
  rateBn: string;
  yaw: number;
  pitch: number;
  applyHref: string;
}

const PRESETS: PresetConfig[] = [
  {
    id: "apartment",
    labelEn: "Urban Apartment",
    labelBn: "শহুরে অ্যাপার্টমেন্ট",
    ltvEn: "70% LTV · 20 Yrs",
    ltvBn: "৭০% এলটিভি · ২০ বছর",
    rateEn: "9.50% p.a.",
    rateBn: "৯.৫০% বার্ষিক",
    yaw: -0.58,
    pitch: 0.44,
    applyHref: "/apply?mode=conventional&product=Flat+Purchase+Loan",
  },
  {
    id: "villa",
    labelEn: "Duplex Villa",
    labelBn: "ডুপ্লেক্স ভিলা",
    ltvEn: "70% LTV · Phased",
    ltvBn: "৭০% এলটিভি · ধাপে বিতরণ",
    rateEn: "9.75% p.a.",
    rateBn: "৯.৭৫% বার্ষিক",
    yaw: 0.62,
    pitch: 0.38,
    applyHref: "/apply?mode=conventional&product=Self+Construction+Loan",
  },
  {
    id: "shariah",
    labelEn: "Shariah Wing",
    labelBn: "শরীয়াহ উইং",
    ltvEn: "HPSM Co-Ownership",
    ltvBn: "এইচপিএসএম অংশীদারি",
    rateEn: "100% Riba-Free",
    rateBn: "১০০% সুদমুক্ত",
    yaw: -0.22,
    pitch: 0.48,
    applyHref: "/apply?mode=shariah&product=HPSM+Home+Financing",
  },
];

export default function Hero3DShowcase() {
  const { lang } = useLanguage();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [preset, setPreset] = useState<PresetId>("apartment");
  const [activeFloor, setActiveFloor] = useState<number>(3);
  const rotRef = useRef({
    yaw: -0.58,
    targetYaw: -0.58,
    pitch: 0.44,
    targetPitch: 0.44,
    dragging: false,
    lastX: 0,
    lastY: 0,
  });

  const activeConfig = PRESETS.find((p) => p.id === preset) || PRESETS[0];

  const handleSelectPreset = (cfg: PresetConfig) => {
    setPreset(cfg.id);
    rotRef.current.targetYaw = cfg.yaw;
    rotRef.current.targetPitch = cfg.pitch;
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let rafId = 0;
    let time = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      canvas.width = Math.round(rect.width * dpr);
      canvas.height = Math.round(rect.height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize);

    type Vec3 = [number, number, number];

    const project = (p: Vec3, w: number, h: number, yaw: number, pitch: number) => {
      const cy = Math.cos(yaw);
      const sy = Math.sin(yaw);
      const cp = Math.cos(pitch);
      const sp = Math.sin(pitch);

      const x1 = p[0] * cy - p[2] * sy;
      const z1 = p[0] * sy + p[2] * cy;
      const y2 = p[1] * cp - z1 * sp;
      const z2 = p[1] * sp + z1 * cp;

      const scale = Math.min(w, h) * 0.85;
      const dist = 4.6;
      const factor = scale / (dist + z2);
      return {
        x: w * 0.5 + x1 * factor,
        y: h * 0.58 - y2 * factor,
        z: z2,
      };
    };

    const drawBox = (
      cx: number,
      cy: number,
      cz: number,
      sx: number,
      sy: number,
      sz: number,
      w: number,
      h: number,
      yaw: number,
      pitch: number,
      colors: { top: string; left: string; right: string; stroke: string }
    ) => {
      const hx = sx / 2;
      const hy = sy / 2;
      const hz = sz / 2;

      const pts: Vec3[] = [
        [cx - hx, cy - hy, cz - hz],
        [cx + hx, cy - hy, cz - hz],
        [cx + hx, cy + hy, cz - hz],
        [cx - hx, cy + hy, cz - hz],
        [cx - hx, cy - hy, cz + hz],
        [cx + hx, cy - hy, cz + hz],
        [cx + hx, cy + hy, cz + hz],
        [cx - hx, cy + hy, cz + hz],
      ];

      const p = pts.map((pt) => project(pt, w, h, yaw, pitch));

      const faces: { idx: number[]; fill: string }[] = [
        { idx: [3, 2, 6, 7], fill: colors.top },
        { idx: [0, 1, 2, 3], fill: colors.left },
        { idx: [4, 5, 6, 7], fill: colors.right },
        { idx: [0, 3, 7, 4], fill: colors.left },
        { idx: [1, 2, 6, 5], fill: colors.right },
      ];

      const sorted = faces
        .map((f) => ({
          ...f,
          avgZ: f.idx.reduce((acc, i) => acc + p[i].z, 0) / 4,
        }))
        .sort((a, b) => b.avgZ - a.avgZ);

      for (const f of sorted) {
        ctx.beginPath();
        ctx.moveTo(p[f.idx[0]].x, p[f.idx[0]].y);
        for (let k = 1; k < f.idx.length; k++) {
          ctx.lineTo(p[f.idx[k]].x, p[f.idx[k]].y);
        }
        ctx.closePath();
        ctx.fillStyle = f.fill;
        ctx.fill();
        ctx.strokeStyle = colors.stroke;
        ctx.lineWidth = 1;
        ctx.stroke();
      }
    };

    const render = () => {
      const rect = canvas.getBoundingClientRect();
      const w = rect.width;
      const h = rect.height;
      if (w > 0 && h > 0) {
        ctx.clearRect(0, 0, w, h);

        const baseYaw = PRESETS.find((p) => p.id === preset)?.yaw ?? -0.58;
        if (!rotRef.current.dragging && !reducedMotion) {
          time += 0.008;
          rotRef.current.targetYaw = baseYaw + Math.sin(time * 0.7) * 0.14;
        }
        rotRef.current.yaw += (rotRef.current.targetYaw - rotRef.current.yaw) * 0.08;
        rotRef.current.pitch += (rotRef.current.targetPitch - rotRef.current.pitch) * 0.08;

        const yaw = rotRef.current.yaw;
        const pitch = rotRef.current.pitch;

        // Ground grid
        ctx.save();
        ctx.strokeStyle =
          preset === "shariah"
            ? "rgba(52, 211, 153, 0.16)"
            : preset === "villa"
            ? "rgba(251, 191, 36, 0.14)"
            : "rgba(56, 189, 248, 0.14)";
        ctx.lineWidth = 1;
        for (let g = -1.6; g <= 1.61; g += 0.4) {
          const a = project([g, -0.78, -1.6], w, h, yaw, pitch);
          const b = project([g, -0.78, 1.6], w, h, yaw, pitch);
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();

          const c = project([-1.6, -0.78, g], w, h, yaw, pitch);
          const d = project([1.6, -0.78, g], w, h, yaw, pitch);
          ctx.beginPath();
          ctx.moveTo(c.x, c.y);
          ctx.lineTo(d.x, d.y);
          ctx.stroke();
        }
        ctx.restore();

        // Podium base
        drawBox(0, -0.68, 0, 2.35, 0.18, 1.95, w, h, yaw, pitch, {
          top: "rgba(14, 42, 71, 0.94)",
          left: "rgba(8, 27, 48, 0.96)",
          right: "rgba(26, 59, 95, 0.96)",
          stroke: "rgba(56, 189, 248, 0.35)",
        });

        if (preset === "apartment") {
          drawBox(-0.62, -0.25, 0.15, 0.72, 0.68, 0.95, w, h, yaw, pitch, {
            top: "rgba(5, 150, 105, 0.85)",
            left: "rgba(6, 95, 70, 0.88)",
            right: "rgba(13, 122, 83, 0.9)",
            stroke: "rgba(110, 231, 183, 0.5)",
          });
          for (let f = 0; f < 5; f++) {
            const isActive = f === activeFloor;
            drawBox(0.32, -0.45 + f * 0.31, -0.08, 1.08, 0.25, 1.02, w, h, yaw, pitch, {
              top: isActive ? "rgba(0, 159, 225, 0.96)" : "rgba(30, 64, 115, 0.88)",
              left: isActive ? "rgba(2, 102, 152, 0.94)" : "rgba(15, 38, 68, 0.9)",
              right: isActive ? "rgba(56, 189, 248, 0.9)" : "rgba(23, 55, 94, 0.9)",
              stroke: isActive ? "rgba(186, 230, 253, 0.95)" : "rgba(56, 189, 248, 0.32)",
            });
          }
          drawBox(0.32, 0.98, -0.08, 0.65, 0.14, 0.6, w, h, yaw, pitch, {
            top: "rgba(245, 158, 11, 0.95)",
            left: "rgba(180, 83, 9, 0.92)",
            right: "rgba(217, 119, 6, 0.92)",
            stroke: "rgba(253, 230, 138, 0.8)",
          });
        } else if (preset === "villa") {
          // Ground courtyard & pool
          drawBox(-0.55, -0.54, 0.42, 0.85, 0.08, 0.75, w, h, yaw, pitch, {
            top: "rgba(56, 189, 248, 0.82)",
            left: "rgba(2, 132, 199, 0.85)",
            right: "rgba(14, 165, 233, 0.85)",
            stroke: "rgba(186, 230, 253, 0.7)",
          });
          // Ground floor wide residence
          const f0 = activeFloor === 0 || activeFloor === 1;
          drawBox(0.15, -0.35, -0.1, 1.65, 0.44, 1.15, w, h, yaw, pitch, {
            top: f0 ? "rgba(245, 158, 11, 0.92)" : "rgba(30, 58, 95, 0.9)",
            left: f0 ? "rgba(180, 83, 9, 0.9)" : "rgba(15, 38, 68, 0.92)",
            right: f0 ? "rgba(251, 191, 36, 0.88)" : "rgba(26, 59, 95, 0.92)",
            stroke: "rgba(253, 230, 138, 0.65)",
          });
          // Upper cantilevered duplex suite
          const f1 = activeFloor >= 2;
          drawBox(0.28, 0.12, -0.15, 1.18, 0.42, 0.95, w, h, yaw, pitch, {
            top: f1 ? "rgba(0, 159, 225, 0.95)" : "rgba(30, 64, 115, 0.9)",
            left: f1 ? "rgba(2, 102, 152, 0.92)" : "rgba(15, 38, 68, 0.92)",
            right: f1 ? "rgba(56, 189, 248, 0.88)" : "rgba(23, 55, 94, 0.92)",
            stroke: "rgba(186, 230, 253, 0.85)",
          });
          // Rooftop solar pergola
          drawBox(0.28, 0.42, -0.15, 0.85, 0.12, 0.65, w, h, yaw, pitch, {
            top: "rgba(245, 158, 11, 0.95)",
            left: "rgba(180, 83, 9, 0.92)",
            right: "rgba(217, 119, 6, 0.92)",
            stroke: "rgba(253, 230, 138, 0.85)",
          });
        } else {
          // Shariah Wing: Twin symmetric emerald towers + central gold dome crown
          for (let f = 0; f < 4; f++) {
            const isActive = f === Math.min(activeFloor, 3);
            drawBox(-0.48, -0.42 + f * 0.32, 0, 0.72, 0.26, 0.85, w, h, yaw, pitch, {
              top: isActive ? "rgba(16, 185, 129, 0.95)" : "rgba(6, 95, 70, 0.9)",
              left: isActive ? "rgba(4, 120, 87, 0.94)" : "rgba(6, 78, 59, 0.92)",
              right: isActive ? "rgba(52, 211, 153, 0.9)" : "rgba(5, 150, 105, 0.88)",
              stroke: "rgba(167, 243, 208, 0.65)",
            });
            drawBox(0.48, -0.42 + f * 0.32, 0, 0.72, 0.26, 0.85, w, h, yaw, pitch, {
              top: isActive ? "rgba(16, 185, 129, 0.95)" : "rgba(6, 95, 70, 0.9)",
              left: isActive ? "rgba(4, 120, 87, 0.94)" : "rgba(6, 78, 59, 0.92)",
              right: isActive ? "rgba(52, 211, 153, 0.9)" : "rgba(5, 150, 105, 0.88)",
              stroke: "rgba(167, 243, 208, 0.65)",
            });
          }
          // Skybridge + Gold Crescent Crown
          drawBox(0, 0.22, 0, 1.15, 0.2, 0.48, w, h, yaw, pitch, {
            top: "rgba(212, 160, 23, 0.95)",
            left: "rgba(161, 98, 7, 0.92)",
            right: "rgba(245, 158, 11, 0.92)",
            stroke: "rgba(254, 243, 199, 0.85)",
          });
        }
      }

      if (!reducedMotion) {
        rafId = requestAnimationFrame(render);
      }
    };

    render();
    return () => {
      window.removeEventListener("resize", resize);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [activeFloor, preset]);

  const onPointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    rotRef.current.dragging = true;
    rotRef.current.lastX = e.clientX;
    rotRef.current.lastY = e.clientY;
  };
  const onPointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!rotRef.current.dragging) return;
    const dx = e.clientX - rotRef.current.lastX;
    const dy = e.clientY - rotRef.current.lastY;
    rotRef.current.lastX = e.clientX;
    rotRef.current.lastY = e.clientY;
    rotRef.current.targetYaw += dx * 0.008;
    rotRef.current.targetPitch = Math.max(0.18, Math.min(0.82, rotRef.current.targetPitch + dy * 0.006));
  };
  const onPointerUp = () => {
    rotRef.current.dragging = false;
  };

  return (
    <div className="relative p-2 sm:p-3">
      {/* Property Preset Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-2 mb-2 px-1">
        <div className="inline-flex items-center space-x-1.5 text-[11px] font-bold uppercase tracking-wider text-sky-300">
          <Building2 className="w-3.5 h-3.5 text-nhfil-blue" />
          <span>{lang === "bn" ? "৩ডি প্রোপার্টি মডেল" : "3D Property Stage"}</span>
        </div>
        <div className="flex items-center gap-1 bg-white/5 p-0.5 rounded-full backdrop-blur-md">
          {PRESETS.map((cfg) => (
            <button
              key={cfg.id}
              type="button"
              onClick={() => handleSelectPreset(cfg)}
              className={`px-2.5 py-1 rounded-full text-[10px] font-bold transition-all ${
                preset === cfg.id
                  ? cfg.id === "shariah"
                    ? "bg-emerald-500 text-slate-950"
                    : "bg-nhfil-blue text-white"
                  : "text-slate-300 hover:text-white"
              }`}
            >
              {lang === "bn" ? cfg.labelBn : cfg.labelEn}
            </button>
          ))}
        </div>
      </div>

      {/* Seamless 3D Canvas */}
      <div className="relative h-64 sm:h-80 w-full rounded-2xl overflow-hidden">
        <canvas
          ref={canvasRef}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerLeave={onPointerUp}
          aria-label="Interactive 3D architectural building model"
          className="w-full h-full cursor-grab active:cursor-grabbing touch-none block"
        />

        {/* Floating Glass Stat Pills */}
        <div className="pointer-events-none absolute top-3 left-3 px-3.5 py-2 rounded-2xl bg-slate-900/65 backdrop-blur-md shadow-lg">
          <p className="text-[10px] uppercase tracking-wider text-slate-300 font-semibold">
            {lang === "bn" ? "সর্বোচ্চ অর্থায়ন" : "Financing Structure"}
          </p>
          <p className="text-sm font-black text-white tabular-nums">
            {lang === "bn" ? activeConfig.ltvBn : activeConfig.ltvEn}
          </p>
        </div>

        <div className="pointer-events-none absolute bottom-3 right-3 px-3.5 py-2 rounded-2xl bg-emerald-950/75 backdrop-blur-md shadow-lg flex items-center space-x-2">
          <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
          <div>
            <p className="text-[10px] uppercase tracking-wider text-emerald-300 font-semibold">
              {lang === "bn" ? "রেট / কাঠামো" : "Rate / Structure"}
            </p>
            <p className="text-xs font-extrabold text-white tabular-nums">
              {lang === "bn" ? activeConfig.rateBn : activeConfig.rateEn}
            </p>
          </div>
        </div>
      </div>

      {/* Floor Selector + Instant Pre-Qualify CTA */}
      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 px-1">
        <div className="flex items-center gap-1">
          <span className="text-[11px] font-semibold text-slate-400 mr-1 flex items-center gap-1">
            <Sparkles className="w-3 h-3 text-sky-400" />
            {lang === "bn" ? "ফ্লোর:" : "Level:"}
          </span>
          {[1, 2, 3, 4, 5].map((lvl, idx) => (
            <button
              key={lvl}
              type="button"
              onClick={() => setActiveFloor(idx)}
              className={`px-2 py-1 rounded-lg text-[11px] font-bold transition-all ${
                activeFloor === idx
                  ? "bg-nhfil-blue text-white shadow-md"
                  : "bg-white/10 text-slate-300 hover:bg-white/20"
              }`}
            >
              L{lvl}
            </button>
          ))}
        </div>

        <Link
          href={activeConfig.applyHref}
          className="inline-flex items-center space-x-1.5 px-3.5 py-1.5 rounded-full bg-white text-slate-950 hover:bg-sky-100 text-[11px] font-bold transition-colors shadow-md"
        >
          <span>{lang === "bn" ? "প্রাক-যোগ্যতা যাচাই" : "Pre-Qualify"}</span>
          <ArrowRight className="w-3 h-3" />
        </Link>
      </div>
    </div>
  );
}
