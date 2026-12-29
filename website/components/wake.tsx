"use client";

import { useEffect, useRef } from "react";
import { createField, decay, stamp, RAMP, type Field } from "./wakefield";

const CELL = 12;

export default function Wake() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current;
    if (!canvas?.parentElement) return;
    const section = canvas.parentElement;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let field: Field = createField(1, 1, CELL), w = 0, h = 0, ink = "", raf = 0, last = 0;
    let timer: ReturnType<typeof setTimeout> | null = null;
    const pointer = { x: -1, y: -1, t: 0, has: false };
    let desktop = false, hasBox = false, frames = 0, bx = 0, by = 0, bw = 0, bh = 0;
    const ss = (t: number) => { t = Math.max(0, Math.min(1, t)); return t * t * (3 - 2 * t); };
    const measureBox = () => { const el = document.getElementById("ascii-box"); if (!el) { hasBox = false; return; } const s = section.getBoundingClientRect(), b = el.getBoundingClientRect(); bx = b.left - s.left; by = b.top - s.top; bw = b.width; bh = b.height; hasBox = bw > 0 && bh > 0; };
    const resize = () => {
      w = section.clientWidth; h = section.clientHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.round(w * dpr)); canvas.height = Math.max(1, Math.round(h * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      field = createField(w, h, CELL);
      const cs = getComputedStyle(canvas); ink = cs.color;
      const mono = cs.getPropertyValue("--font-mono") || "ui-monospace, monospace";
      ctx.font = `${CELL * 0.85}px ${mono}`; ctx.textAlign = "center"; ctx.textBaseline = "middle"; measureBox();
    };
    const draw = () => {
      ctx.clearRect(0, 0, w, h); ctx.fillStyle = ink; let lastA = -1;
      for (let gy = 0; gy < field.rows; gy++) {
        for (let gx = 0; gx < field.cols; gx++) {
          const idx = gy * field.cols + gx;
          const lum = Math.max(field.ambient[idx]!, field.heat[idx]!);
          if (lum <= 0.03) continue;
          const ch = RAMP[Math.min(9, Math.floor(lum * 9))];
          if (ch === " ") continue;
          const cx = gx * CELL + CELL / 2, cy = gy * CELL + CELL / 2;
          let alpha = Math.min(1, 0.15 + lum * 0.85);
          if (hasBox) {
            const dx = cx - bx, dR = bx + bw - cx, dT = cy - by, dB = by + bh - cy;
            if (dx >= 0 && dR >= 0 && dT >= 0 && dB >= 0) {
              const fx = desktop ? ss(dx / 340) : ss(Math.min(dx, dR) / 160);
              const fy = ss(Math.min(dT, dB) / (desktop ? 110 : 56));
              alpha *= 1 - fx * fy;
            }
          }
          if (alpha < 0.01) continue;
          if (Math.abs(alpha - lastA) > 0.03) { ctx.globalAlpha = alpha; lastA = alpha; }
          ctx.fillText(ch, cx, cy);
        }
      }
      ctx.globalAlpha = 1;
    };
    const onPointerMove = (e: PointerEvent) => {
      const rect = section.getBoundingClientRect();
      const x = e.clientX - rect.left, y = e.clientY - rect.top, now = performance.now();
      if (pointer.has) {
        const speed = Math.hypot(x - pointer.x, y - pointer.y) / Math.max(1, now - pointer.t);
        stamp(field, pointer.x, pointer.y, x, y, CELL, speed);
      } else stamp(field, x, y, x, y, CELL, 0);
      pointer.x = x; pointer.y = y; pointer.t = now; pointer.has = true;
      if (!raf) { last = 0; raf = requestAnimationFrame(loop); }
    };
    const onPointerLeave = () => { pointer.has = false; };
    const loop = (now: number) => {
      const dt = last ? Math.min(64, now - last) / 1000 : 1 / 60;
      last = now; const any = decay(field, dt); if (++frames % 60 === 0) measureBox(); draw();
      if (!any) { raf = 0; return; } raf = requestAnimationFrame(loop);
    };
    const ro = new ResizeObserver(() => {
      if (timer) clearTimeout(timer);
      timer = setTimeout(() => { timer = null; resize(); draw(); }, 150);
    });
    const mq = window.matchMedia("(min-width:1024px)"); desktop = mq.matches;
    const onMq = () => { desktop = mq.matches; measureBox(); if (reduced) draw(); };
    mq.addEventListener("change", onMq);
    document.fonts?.ready.then(() => { measureBox(); if (reduced) draw(); });
    resize();
    if (reduced) draw();
    else {
      section.addEventListener("pointermove", onPointerMove);
      section.addEventListener("pointerleave", onPointerLeave);
      draw();
    }
    ro.observe(section);
    return () => {
      cancelAnimationFrame(raf); ro.disconnect();
      if (timer) clearTimeout(timer);
      section.removeEventListener("pointermove", onPointerMove);
      section.removeEventListener("pointerleave", onPointerLeave); mq.removeEventListener("change", onMq);
    };
  }, []);
  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 block h-full w-full text-[#70707c]" />;
}
