import { useEffect, useRef, useState } from "react";
import { IconArrowRight, IconSpeakerphone, IconX } from "@tabler/icons-react";

const DURATION = 8000;

export default function Banner() {
  const [hidden, setHidden] = useState(false);
  const pausedRef = useRef(false);
  const hoverRef = useRef(false);
  const focusRef = useRef(false);
  const elapsedRef = useRef(0);
  const lastTsRef = useRef(0);
  const rafRef = useRef<number | null>(null);
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      if (barRef.current) barRef.current.style.transform = "scaleX(1)";
      return;
    }
    lastTsRef.current = 0;
    const tick = (now: number) => {
      if (lastTsRef.current === 0) lastTsRef.current = now;
      const dt = now - lastTsRef.current;
      lastTsRef.current = now;
      if (!pausedRef.current) elapsedRef.current += dt;
      if (barRef.current) barRef.current.style.transform = `scaleX(${Math.min(1, elapsedRef.current / DURATION)})`;
      if (elapsedRef.current >= DURATION) {
        if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
        setHidden(true);
        return;
      }
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    };
  }, []);

  const dismiss = () => {
    if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    rafRef.current = null;
    setHidden(true);
  };

  if (hidden) return null;

  return (
    <div
      className="relative border-y border-[#2F2FE4]/40 bg-[color-mix(in_oklab,#2F2FE4_20%,#0b0b0d)] text-[#cfcfff]"
      onMouseEnter={() => {
        hoverRef.current = true;
        pausedRef.current = true;
      }}
      onMouseLeave={() => {
        hoverRef.current = false;
        pausedRef.current = focusRef.current;
      }}
      onFocusCapture={() => {
        focusRef.current = true;
        pausedRef.current = true;
      }}
      onBlurCapture={(e) => {
        if (e.currentTarget.contains(e.relatedTarget as Node | null)) return;
        focusRef.current = false;
        pausedRef.current = hoverRef.current;
      }}
    >
      <a
        href="#install"
        className="group/banner mx-auto flex min-h-[44px] max-w-[1280px] items-center justify-center gap-2 px-12 py-2 text-sm font-medium transition-colors duration-150 hover:bg-[color-mix(in_oklab,#2F2FE4_32%,#0b0b0d)] focus-visible:outline-2 focus-visible:outline-offset-2"
      >
        <IconSpeakerphone className="size-4 shrink-0" />
        <span>
          New features launch,{" "}
          <span className="underline underline-offset-2">Learn more</span>.
        </span>
        <IconArrowRight className="size-3.5 shrink-0 transition-transform duration-150 group-hover/banner:translate-x-0.5" />
      </a>
      <button
        type="button"
        aria-label="Dismiss banner"
        onClick={dismiss}
        className="absolute right-2 top-1/2 flex size-11 -translate-y-1/2 items-center justify-center rounded-md transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2"
      >
        <IconX className="size-4" />
      </button>
      <div
        ref={barRef}
        aria-hidden="true"
        className="absolute bottom-0 left-0 h-px w-full origin-left bg-[#22c55e]"
        style={{ transform: "scaleX(0)" }}
      />
    </div>
  );
}
