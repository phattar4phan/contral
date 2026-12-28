"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { IconCopy } from "@tabler/icons-react";

export default function Copybutton({ text, label }: { text: string; label: string }) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const reduce = useReducedMotion();
  useEffect(() => () => clearTimeout(timer.current), []);
  function onClick() {
    try {
      navigator.clipboard.writeText(text);
    } catch {}
    setCopied(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), 1600);
  }
  const d = (s: number) => (reduce ? 0.01 : s);
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className="ml-auto grid h-full w-14 shrink-0 place-items-center border-l border-[#26262e] text-zinc-400 transition-colors duration-150 hover:bg-[#1a1a20] hover:text-white focus-visible:outline-2 focus-visible:outline-[#8b8bff]"
    >
      <span className="relative size-4">
        <AnimatePresence initial={false}>
          {copied ? (
            <motion.span
              key="check"
              className="absolute inset-0 grid place-items-center"
              initial={{ scale: 0.5, rotate: -30, opacity: 0 }}
              animate={{ scale: 1, rotate: 0, opacity: 1 }}
              exit={{ scale: 0.5, opacity: 0 }}
              transition={{ duration: d(0.18), ease: "easeOut" }}
            >
              <motion.svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="size-4 text-emerald-400"
              >
                <motion.path
                  d="M20 6 9 17l-5-5"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: d(0.22), delay: reduce ? 0 : 0.04, ease: "easeOut" }}
                />
              </motion.svg>
            </motion.span>
          ) : (
            <motion.span
              key="copy"
              className="absolute inset-0 grid place-items-center"
              initial={{ scale: 0.6, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.6, opacity: 0 }}
              transition={{ duration: d(0.15), ease: "easeOut" }}
            >
              <IconCopy className="size-4" />
            </motion.span>
          )}
        </AnimatePresence>
      </span>
    </button>
  );
}
