"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Building2, Sparkles, ShieldCheck, ArrowRight, Move3d } from "lucide-react";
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
    pitch: 0.42,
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
    yaw: 0.65,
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
    yaw: -0.24,
    pitch: 0.46,
    applyHref: "/apply?mode=shariah&product=HPSM+Home+Financing",
  },
];

const FLOOR_LABELS = [
  { id: 0, code: "L1", en: "L1 Lobby", bn: "L1 লবি" },
  { id: 1, code: "L2", en: "L2 Living", bn: "L2 লিভিং" },
  { id: 2, code: "L3", en: "L3 Living", bn: "L3 লিভিং" },
  { id: 3, code: "L4", en: "L4 Terrace", bn: "L4 টেরেস" },
  { id: 4, code: "L5", en: "L5 Penthouse", bn: "L5 পেন্টহাউস" },
];

export default function Hero3DShowcase() {
  const { lang } = useLanguage();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [preset, setPreset] = useState<PresetId>("apartment");
  const [activeFloor, setActiveFloor] = useState<number>(4);
  const rotRef = useRef({
    yaw: -0.58,
    targetYaw: -0.58,
    pitch: 0.42,
    targetPitch: 0.42,
    dragging: false,
    lastX: 0,
    lastY: 0,
  });

  const activeConfig = PRESETS.find((p) => p.id === preset) || PRESETS[0];
  const activeFloorMeta = FLOOR_LABELS[activeFloor] || FLOOR_LABELS[0];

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

      const scale = Math.min(w, h) * 0.92;
      const dist = 4.4;
      const factor = scale / (dist + z2);
      return {
        x: w * 0.5 + x1 * factor,
        y: h * 0.62 - y2 * factor,
        z: z2,
      };
    };

    const drawPoly = (pts: Vec3[], w: number, h: number, yaw: number, pitch: number, fill: string, stroke: string) => {
      const proj = pts.map((pt) => project(pt, w, h, yaw, pitch));
      ctx.beginPath();
      ctx.moveTo(proj[0].x, proj[0].y);
      for (let i = 1; i < proj.length; i++) ctx.lineTo(proj[i].x, proj[i].y);
      ctx.closePath();
      ctx.fillStyle = fill;
      ctx.fill();
      ctx.strokeStyle = stroke;
      ctx.lineWidth = 1.1;
      ctx.stroke();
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
        ctx.lineWidth = 1.1;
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

        // NHFIL Contour Grid
        ctx.save();
        ctx.strokeStyle = "rgba(0, 159, 225, 0.22)";
        ctx.lineWidth = 1;
        for (let g = -1.7; g <= 1.71; g += 0.425) {
          const a = project([g, -0.82, -1.7], w, h, yaw, pitch);
          const b = project([g, -0.82, 1.7], w, h, yaw, pitch);
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();

          const c = project([-1.7, -0.82, g], w, h, yaw, pitch);
          const d = project([1.7, -0.82, g], w, h, yaw, pitch);
          ctx.beginPath();
          ctx.moveTo(c.x, c.y);
          ctx.lineTo(d.x, d.y);
          ctx.stroke();
        }
        ctx.restore();

        // Architectural Podium Plinth
        drawBox(0, -0.72, 0, 2.55, 0.18, 2.1, w, h, yaw, pitch, {
          top: "rgba(30, 64, 115, 0.96)",
          left: "rgba(12, 34, 62, 0.98)",
          right: "rgba(22, 56, 98, 0.98)",
          stroke: "rgba(125, 211, 252, 0.5)",
        });

        if (preset === "apartment") {
          // Tall 6-story Glass Residential Tower + Low Podium Wing
          drawBox(-0.68, -0.35, 0.25, 0.78, 0.56, 0.95, w, h, yaw, pitch, {
            top: "rgba(56, 189, 248, 0.9)",
            left: "rgba(14, 116, 144, 0.92)",
            right: "rgba(2, 132, 199, 0.94)",
            stroke: "rgba(186, 230, 253, 0.7)",
          });
          for (let f = 0; f < 6; f++) {
            const isHighlighted = f === activeFloor || (activeFloor === 4 && f === 5);
            drawBox(0.28, -0.46 + f * 0.28, -0.05, 1.15, 0.22, 1.08, w, h, yaw, pitch, {
              top: isHighlighted ? "rgba(56, 189, 248, 1)" : "rgba(38, 86, 148, 0.94)",
              left: isHighlighted ? "rgba(0, 159, 225, 0.96)" : "rgba(18, 48, 88, 0.94)",
              right: isHighlighted ? "rgba(125, 211, 252, 0.95)" : "rgba(28, 70, 122, 0.94)",
              stroke: isHighlighted ? "#FFFFFF" : "rgba(125, 211, 252, 0.55)",
            });
          }
          // Illuminated Penthouse Crown
          drawBox(0.28, 1.16, -0.05, 0.78, 0.14, 0.72, w, h, yaw, pitch, {
            top: "rgba(125, 211, 252, 0.98)",
            left: "rgba(0, 159, 225, 0.95)",
            right: "rgba(56, 189, 248, 0.95)",
            stroke: "#FFFFFF",
          });
        } else if (preset === "villa") {
          // Wide Two-Wing Dhaka Duplex Villa + Courtyard Pool + Pitched Roof
          drawBox(-0.62, -0.56, 0.48, 0.95, 0.1, 0.85, w, h, yaw, pitch, {
            top: "rgba(56, 189, 248, 0.92)",
            left: "rgba(2, 132, 199, 0.9)",
            right: "rgba(14, 165, 233, 0.92)",
            stroke: "#E0F2FE",
          });
          // Left Ground Living Wing
          drawBox(-0.35, -0.34, -0.25, 1.25, 0.52, 0.95, w, h, yaw, pitch, {
            top: activeFloor <= 1 ? "rgba(56, 189, 248, 0.98)" : "rgba(38, 86, 148, 0.94)",
            left: "rgba(18, 48, 88, 0.95)",
            right: "rgba(28, 70, 122, 0.95)",
            stroke: "rgba(186, 230, 253, 0.75)",
          });
          // Right Double-Height Wing
          drawBox(0.62, -0.18, 0.05, 0.88, 0.84, 1.28, w, h, yaw, pitch, {
            top: activeFloor >= 2 ? "rgba(56, 189, 248, 0.98)" : "rgba(38, 86, 148, 0.94)",
            left: "rgba(0, 122, 184, 0.92)",
            right: "rgba(56, 189, 248, 0.88)",
            stroke: "#FFFFFF",
          });
          // Pitched Architectural Roof Slopes over Left Wing
          drawPoly(
            [
              [-0.98, -0.08, -0.73],
              [0.28, -0.08, -0.73],
              [0.28, 0.34, -0.25],
              [-0.98, 0.34, -0.25],
            ],
            w, h, yaw, pitch, "rgba(0, 159, 225, 0.95)", "#E0F2FE"
          );
          drawPoly(
            [
              [-0.98, -0.08, 0.23],
              [0.28, -0.08, 0.23],
              [0.28, 0.34, -0.25],
              [-0.98, 0.34, -0.25],
            ],
            w, h, yaw, pitch, "rgba(125, 211, 252, 0.95)", "#FFFFFF"
          );
        } else {
          // Shariah Wing: Arched Geometric Pavilion + Twin Emerald Wings + Central Dome
          for (let f = 0; f < 4; f++) {
            const hl = f === Math.min(activeFloor, 3);
            drawBox(-0.62, -0.44 + f * 0.28, 0, 0.68, 0.22, 0.92, w, h, yaw, pitch, {
              top: hl ? "rgba(52, 211, 153, 0.98)" : "rgba(16, 185, 129, 0.82)",
              left: "rgba(6, 95, 70, 0.95)",
              right: "rgba(5, 150, 105, 0.92)",
              stroke: "rgba(167, 243, 208, 0.8)",
            });
            drawBox(0.62, -0.44 + f * 0.28, 0, 0.68, 0.22, 0.92, w, h, yaw, pitch, {
              top: hl ? "rgba(52, 211, 153, 0.98)" : "rgba(16, 185, 129, 0.82)",
              left: "rgba(6, 95, 70, 0.95)",
              right: "rgba(5, 150, 105, 0.92)",
              stroke: "rgba(167, 243, 208, 0.8)",
            });
          }
          // Central Pavilion Bridge & Stepped Dome Crown
          drawBox(0, 0.24, 0, 1.38, 0.22, 0.64, w, h, yaw, pitch, {
            top: "rgba(56, 189, 248, 0.95)",
            left: "rgba(2, 132, 199, 0.94)",
            right: "rgba(14, 165, 233, 0.94)",
            stroke: "#FFFFFF",
          });
          drawBox(0, 0.48, 0, 0.72, 0.22, 0.52, w, h, yaw, pitch, {
            top: "rgba(251, 191, 36, 0.98)",
            left: "rgba(180, 83, 9, 0.94)",
            right: "rgba(245, 158, 11, 0.95)",
            stroke: "#FEF3C7",
          });
          drawBox(0, 0.68, 0, 0.36, 0.18, 0.32, w, h, yaw, pitch, {
            top: "#FDE68A",
            left: "rgba(217, 119, 6, 0.95)",
            right: "rgba(245, 158, 11, 0.95)",
            stroke: "#FFFFFF",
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
    <div className="relative p-1 sm:p-2">
      {/* Property Preset Switcher + Affordance */}
      <div className="flex flex-wrap items-center justify-between gap-2 mb-2 px-1">
        <div className="inline-flex items-center space-x-1.5 text-[11px] font-bold uppercase tracking-wider text-sky-300">
          <Move3d className="w-4 h-4 text-[#009fe1]" />
          <span>{lang === "bn" ? "ঘোরান · ফ্লোর দেখুন" : "Drag to Orbit · Click Floors"}</span>
        </div>
        <div className="flex items-center gap-1 bg-white/10 p-0.5 rounded-full backdrop-blur-md">
          {PRESETS.map((cfg) => (
            <button
              key={cfg.id}
              type="button"
              onClick={() => handleSelectPreset(cfg)}
              className={`px-3 py-1 rounded-full text-[11px] font-bold transition-all ${
                preset === cfg.id
                  ? "bg-[#009fe1] text-white shadow-sm"
                  : "text-slate-300 hover:text-white"
              }`}
            >
              {lang === "bn" ? cfg.labelBn : cfg.labelEn}
            </button>
          ))}
        </div>
      </div>

      {/* Large Brightly Lit Seamless 3D Stage */}
      <div className="relative h-[400px] lg:h-[480px] w-full rounded-3xl overflow-hidden">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,159,225,0.22),transparent_68%)]" />
        <canvas
          ref={canvasRef}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerLeave={onPointerUp}
          aria-label="Interactive 3D architectural building model"
          className="relative z-10 w-full h-full cursor-grab active:cursor-grabbing touch-none block"
        />

        {/* Floating Glass Stat Pills */}
        <div className="pointer-events-none absolute top-4 left-4 z-20 px-4 py-2.5 rounded-2xl bg-[#040B16]/75 backdrop-blur-md border border-white/10 shadow-xl">
          <p className="text-[10px] uppercase tracking-wider text-sky-300 font-semibold">
            {lang === "bn" ? activeFloorMeta.bn : activeFloorMeta.en}
          </p>
          <p className="text-sm font-black text-white tabular-nums mt-0.5">
            {lang === "bn" ? activeConfig.ltvBn : activeConfig.ltvEn}
          </p>
        </div>

        <div className="pointer-events-none absolute bottom-4 right-4 z-20 px-4 py-2.5 rounded-2xl bg-[#040B16]/75 backdrop-blur-md border border-emerald-400/30 shadow-xl flex items-center space-x-2">
          <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
          <div>
            <p className="text-[10px] uppercase tracking-wider text-emerald-300 font-semibold">
              {lang === "bn" ? "রেট / কাঠামো" : "Indicative Rate"}
            </p>
            <p className="text-xs font-extrabold text-white tabular-nums">
              {lang === "bn" ? activeConfig.rateBn : activeConfig.rateEn}
            </p>
          </div>
        </div>
      </div>

      {/* Labelled Floor Badges + Pre-Qualify CTA */}
      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 px-1">
        <div className="flex flex-wrap items-center gap-1.5">
          <Building2 className="w-3.5 h-3.5 text-sky-400 mr-0.5" />
          {FLOOR_LABELS.map((lvl) => (
            <button
              key={lvl.id}
              type="button"
              onClick={() => setActiveFloor(lvl.id)}
              title={lang === "bn" ? lvl.bn : lvl.en}
              className={`px-2.5 py-1 rounded-full text-[11px] font-bold transition-all ${
                activeFloor === lvl.id
                  ? "bg-[#009fe1] text-white shadow-md"
                  : "bg-white/10 text-slate-300 hover:bg-white/20"
              }`}
            >
              {lang === "bn" ? lvl.bn : lvl.en}
            </button>
          ))}
        </div>

        <Link
          href={activeConfig.applyHref}
          className="inline-flex items-center space-x-1.5 px-4 py-2 rounded-full bg-[#009fe1] hover:bg-sky-400 text-white text-xs font-bold transition-colors shadow-lg"
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>{lang === "bn" ? "প্রাক-যোগ্যতা যাচাই" : "Pre-Qualify"}</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </div>
  );
}
