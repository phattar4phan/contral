"use client";
import { useEffect, useRef, useState } from "react";
export default function PixelVideo() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [desktop, setDesktop] = useState(false), [mounted, setMounted] = useState(false), [aboutLeft, setAboutLeft] = useState<number | null>(null);
  useEffect(() => {
    const mq = window.matchMedia("(min-width:1024px)"), on = (e: MediaQueryListEvent) => setDesktop(e.matches);
    setDesktop(mq.matches); setMounted(true); mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  useEffect(() => {
    if (!desktop) return;
    let dead = false;
    const measure = () => {
      const el = document.getElementById("nav-about"), sec = wrapRef.current?.parentElement;
      const tn = el ? [...el.childNodes].find((n) => n.nodeType === 3) : undefined;
      if (sec && tn) {
        const range = document.createRange();
        range.setStart(tn, 0); range.setEnd(tn, 1);
        setAboutLeft(Math.round(range.getBoundingClientRect().left - sec.getBoundingClientRect().left));
      } else setAboutLeft(555);
    };
    measure(); document.fonts.ready.then(() => { if (!dead) measure(); }); window.addEventListener("resize", measure);
    return () => { dead = true; window.removeEventListener("resize", measure); };
  }, [desktop]);
  useEffect(() => {
    const wrap = wrapRef.current, video = videoRef.current, canvas = canvasRef.current;
    if (!wrap || !video || !canvas) return;
    const ctx = canvas.getContext("2d");
    const off = document.createElement("canvas");
    const offCtx = off.getContext("2d");
    if (!ctx || !offCtx) return;
    const reducedMq = window.matchMedia("(prefers-reduced-motion: reduce)"), desktopMq = window.matchMedia("(min-width:1024px)");
    let raf = 0, lastT = -1, dead = false, cols = 0, rows = 0, lastW = 0, lastH = 0, lastCell = 0, visible = true, timer: ReturnType<typeof setTimeout> | null = null;
    const draw = () => {
      const boxW = wrap.clientWidth, boxH = wrap.clientHeight;
      if (!boxW || !boxH || video.seeking || video.readyState < 2 || !video.videoWidth || !video.videoHeight) return;
      const cell = desktopMq.matches ? 15 : 11;
      if (cell !== lastCell || Math.abs(boxW - lastW) > 2 || Math.abs(boxH - lastH) > 2) {
        lastW = boxW; lastH = boxH; lastCell = cell;
        cols = Math.ceil(boxW / cell); rows = Math.ceil(boxH / cell);
        if (off.width !== cols || off.height !== rows) { off.width = cols; off.height = rows; }
      }
      if (!cols || !rows) return;
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      const bw = Math.round(boxW * dpr), bh = Math.round(boxH * dpr);
      if (canvas.width !== bw || canvas.height !== bh) { canvas.width = bw; canvas.height = bh; }
      const srcAspect = 2560 / 1424, gridAspect = cols / rows;
      let sx = 0, sy = 0, sw = video.videoWidth, sh = video.videoHeight;
      if (srcAspect > gridAspect) { sw = video.videoHeight * gridAspect; sx = (video.videoWidth - sw) / 2; }
      else { sh = video.videoWidth / gridAspect; sy = (video.videoHeight - sh) / 2; }
      const zw = sw / 1.55, zh = sh / 1.55, cx = sx + sw * 0.52, cy = sy + sh * 0.47;
      const nsx = Math.max(0, Math.min(cx - zw / 2, video.videoWidth - zw)), nsy = Math.max(0, Math.min(cy - zh / 2, video.videoHeight - zh));
      offCtx.imageSmoothingEnabled = true;
      offCtx.drawImage(video, nsx, nsy, zw, zh, 0, 0, cols, rows);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.imageSmoothingEnabled = false;
      ctx.clearRect(0, 0, boxW, boxH);
      ctx.drawImage(off, 0, 0, boxW, boxH); lastT = video.currentTime;
    };
    const tick = () => { if (!dead) { if (Math.abs(video.currentTime - lastT) >= 0.02 || Math.abs(wrap.clientWidth - lastW) > 2 || Math.abs(wrap.clientHeight - lastH) > 2) draw(); raf = requestAnimationFrame(tick); } };
    const start = () => { cancelAnimationFrame(raf); lastT = -1; raf = requestAnimationFrame(tick); };
    const onLoaded = () => { if (reducedMq.matches) { video.pause(); draw(); } else if (visible) video.play().catch(() => {}); };
    const onMq = (e: MediaQueryListEvent) => {
      if (e.matches) { cancelAnimationFrame(raf); raf = 0; video.pause(); draw(); }
      else if (visible) { video.play().catch(() => {}); start(); }
    };
    const ro = new ResizeObserver(() => { if (timer) clearTimeout(timer); timer = setTimeout(() => { timer = null; draw(); }, 150); });
    ro.observe(wrap);
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (reducedMq.matches) return;
      if (!e.isIntersecting) { video.pause(); cancelAnimationFrame(raf); raf = 0; }
      else { video.play().catch(() => {}); if (!raf) raf = requestAnimationFrame(tick); }
    });
    io.observe(wrap);
    reducedMq.addEventListener("change", onMq);
    video.addEventListener("loadeddata", onLoaded);
    if (video.readyState >= 2) onLoaded();
    else if (!reducedMq.matches) video.play().catch(() => {});
    if (!reducedMq.matches) start();
    return () => {
      dead = true; cancelAnimationFrame(raf); ro.disconnect(); io.disconnect();
      if (timer) clearTimeout(timer); reducedMq.removeEventListener("change", onMq); video.removeEventListener("loadeddata", onLoaded);
    };
  }, []);
  const vm = desktop ? "linear-gradient(to bottom, transparent 0, rgba(0,0,0,.4) 45px, black 110px, black calc(100% - 110px), rgba(0,0,0,.4) calc(100% - 45px), transparent 100%)" : "linear-gradient(to bottom, transparent 0, rgba(0,0,0,.45) 24px, black 56px, black calc(100% - 56px), rgba(0,0,0,.45) calc(100% - 24px), transparent 100%)";
  const hm = desktop ? "linear-gradient(to right, transparent 0, rgba(0,0,0,.13) 70px, rgba(0,0,0,.34) 140px, rgba(0,0,0,.62) 210px, rgba(0,0,0,.85) 280px, black 340px)" : "linear-gradient(to right, transparent 0, rgba(0,0,0,.15) 35px, rgba(0,0,0,.4) 75px, rgba(0,0,0,.7) 120px, black 160px, black calc(100% - 160px), rgba(0,0,0,.7) calc(100% - 120px), rgba(0,0,0,.4) calc(100% - 75px), rgba(0,0,0,.15) calc(100% - 35px), transparent 100%)";
  return (
    <div id="ascii-box" ref={wrapRef} aria-hidden="true" style={{ ...(desktop && aboutLeft != null ? { left: aboutLeft } : {}), maskImage: vm, WebkitMaskImage: vm }} className={`${desktop ? "absolute inset-y-0 right-0 z-0 overflow-hidden" : "relative z-0 mt-10 h-[220px] w-full overflow-hidden"} transition-opacity duration-[240ms] motion-reduce:transition-none ${mounted ? "opacity-100" : "opacity-0"}`}>
      <div className="h-full w-full" style={{ maskImage: hm, WebkitMaskImage: hm }}>
        <video ref={videoRef} src="/ascii.mp4" muted loop playsInline preload="auto" className="hidden" />
        <canvas ref={canvasRef} className="block h-full w-full" />
      </div>
    </div>
  );
}
