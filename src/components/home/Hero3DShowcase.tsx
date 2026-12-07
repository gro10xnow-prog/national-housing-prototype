"use client";

import React, { useEffect, useRef, useState } from "react";
import { Building2, Sparkles, ShieldCheck } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export default function Hero3DShowcase() {
  const { lang } = useLanguage();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const rotRef = useRef({ yaw: -0.58, targetYaw: -0.58, pitch: 0.44, targetPitch: 0.44, dragging: false, lastX: 0, lastY: 0 });
  const [activeFloor, setActiveFloor] = useState<number>(3);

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

      // Rotate around Y
      const x1 = p[0] * cy - p[2] * sy;
      const z1 = p[0] * sy + p[2] * cy;
      // Rotate around X
      const y2 = p[1] * cp - z1 * sp;
      const z2 = p[1] * sp + z1 * cp;

      const scale = Math.min(w, h) * 0.85;
      const dist = 4.6;
      const factor = scale / (dist + z2);
      return {
        x: w * 0.5 + x1 * factor,
        y: h * 0.56 - y2 * factor,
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
        { idx: [3, 2, 6, 7], fill: colors.top },    // top
        { idx: [0, 1, 2, 3], fill: colors.left },   // back
        { idx: [4, 5, 6, 7], fill: colors.right },  // front
        { idx: [0, 3, 7, 4], fill: colors.left },   // left
        { idx: [1, 2, 6, 5], fill: colors.right },  // right
      ];

      // Sort faces back-to-front by average z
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

        if (!rotRef.current.dragging && !reducedMotion) {
          time += 0.008;
          rotRef.current.targetYaw = -0.58 + Math.sin(time * 0.7) * 0.18;
        }
        rotRef.current.yaw += (rotRef.current.targetYaw - rotRef.current.yaw) * 0.08;
        rotRef.current.pitch += (rotRef.current.targetPitch - rotRef.current.pitch) * 0.08;

        const yaw = rotRef.current.yaw;
        const pitch = rotRef.current.pitch;

        // Subtle architectural ground grid
        ctx.save();
        ctx.strokeStyle = "rgba(56, 189, 248, 0.14)";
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
        drawBox(0, -0.68, 0, 2.3, 0.18, 1.9, w, h, yaw, pitch, {
          top: "rgba(14, 42, 71, 0.92)",
          left: "rgba(8, 27, 48, 0.95)",
          right: "rgba(26, 59, 95, 0.95)",
          stroke: "rgba(56, 189, 248, 0.35)",
        });

        // Side low-rise wing (Commercial / Shariah Wing)
        drawBox(-0.62, -0.25, 0.15, 0.72, 0.68, 0.95, w, h, yaw, pitch, {
          top: "rgba(5, 150, 105, 0.85)",
          left: "rgba(6, 95, 70, 0.88)",
          right: "rgba(13, 122, 83, 0.9)",
          stroke: "rgba(110, 231, 183, 0.5)",
        });

        // Main 5-floor residential tower
        const floors = 5;
        for (let f = 0; f < floors; f++) {
          const yCenter = -0.45 + f * 0.31;
          const isActive = f === activeFloor;
          drawBox(0.32, yCenter, -0.08, 1.08, 0.25, 1.02, w, h, yaw, pitch, {
            top: isActive ? "rgba(0, 159, 225, 0.95)" : "rgba(30, 64, 115, 0.88)",
            left: isActive ? "rgba(2, 102, 152, 0.92)" : "rgba(15, 38, 68, 0.9)",
            right: isActive ? "rgba(56, 189, 248, 0.88)" : "rgba(23, 55, 94, 0.9)",
            stroke: isActive ? "rgba(186, 230, 253, 0.95)" : "rgba(56, 189, 248, 0.32)",
          });
        }

        // Crown / Rooftop Beacon
        drawBox(0.32, 0.98, -0.08, 0.65, 0.14, 0.6, w, h, yaw, pitch, {
          top: "rgba(245, 158, 11, 0.95)",
          left: "rgba(180, 83, 9, 0.92)",
          right: "rgba(217, 119, 6, 0.92)",
          stroke: "rgba(253, 230, 138, 0.8)",
        });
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
  }, [activeFloor]);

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
    <div className="relative rounded-3xl bg-gradient-to-br from-slate-900/90 via-[#0b233d]/90 to-slate-950/95 border border-white/15 p-4 sm:p-5 shadow-2xl backdrop-blur-xl">
      {/* Top Status Bar */}
      <div className="flex items-center justify-between gap-2 mb-2">
        <div className="inline-flex items-center space-x-2 text-[11px] font-bold uppercase tracking-wider text-sky-300">
          <Building2 className="w-3.5 h-3.5 text-nhfil-blue" />
          <span>{lang === "bn" ? "৩ডি আবাসন মডেল" : "Interactive 3D Residence"}</span>
        </div>
        <span className="inline-flex items-center space-x-1 px-2.5 py-0.5 rounded-full bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 text-[10px] font-bold">
          <Sparkles className="w-3 h-3" />
          <span>{lang === "bn" ? "ঘুরিয়ে দেখুন" : "Drag to Orbit"}</span>
        </span>
      </div>

      {/* 3D Canvas */}
      <div className="relative h-56 sm:h-72 w-full rounded-2xl overflow-hidden bg-slate-950/50 border border-white/10">
        <canvas
          ref={canvasRef}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerLeave={onPointerUp}
          aria-label="Interactive 3D architectural building model"
          className="w-full h-full cursor-grab active:cursor-grabbing touch-none block"
        />

        {/* Floating Glass Stat Cards */}
        <div className="pointer-events-none absolute top-3 left-3 px-3 py-2 rounded-xl bg-slate-900/80 border border-white/15 backdrop-blur-md">
          <p className="text-[10px] uppercase tracking-wider text-slate-400 font-semibold">
            {lang === "bn" ? "সর্বোচ্চ অর্থায়ন" : "Max Financing"}
          </p>
          <p className="text-sm font-black text-white">70% LTV · 20 Yrs</p>
        </div>

        <div className="pointer-events-none absolute bottom-3 right-3 px-3 py-2 rounded-xl bg-emerald-950/80 border border-emerald-400/30 backdrop-blur-md flex items-center space-x-2">
          <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
          <div>
            <p className="text-[10px] uppercase tracking-wider text-emerald-300 font-semibold">
              {lang === "bn" ? "ইন্ডিকেটিভ রেট" : "Indicative Rate"}
            </p>
            <p className="text-xs font-extrabold text-white">9.50% p.a.</p>
          </div>
        </div>
      </div>

      {/* Interactive Floor Selector */}
      <div className="mt-3 flex items-center justify-between gap-2">
        <span className="text-[11px] font-semibold text-slate-300">
          {lang === "bn" ? "ফ্লোর হাইলাইট:" : "Highlight Level:"}
        </span>
        <div className="flex items-center gap-1.5">
          {[1, 2, 3, 4, 5].map((lvl, idx) => (
            <button
              key={lvl}
              type="button"
              onClick={() => setActiveFloor(idx)}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition-all ${
                activeFloor === idx
                  ? "bg-nhfil-blue text-white shadow-md"
                  : "bg-white/10 text-slate-300 hover:bg-white/20"
              }`}
            >
              L{lvl}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
