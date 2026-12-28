"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { IconAppWindow, IconFolderOpen, IconSearch, IconTerminal, type TablerIcon } from "@tabler/icons-react";

type Row = { name: string; match?: string; meta: string; icon: TablerIcon; sel?: boolean };

const rows: Row[] = [
  { name: "Firefox", match: "Fire", meta: "firefox.desktop", icon: IconAppWindow, sel: true },
  { name: "Files", meta: "org.gnome.Files", icon: IconFolderOpen },
  { name: "Terminal", meta: "terminal", icon: IconTerminal },
];

const WORD = "fire";

export default function Launcher() {
  const reduce = useReducedMotion();
  const [q, setQ] = useState("");
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (reduce) {
      setQ(WORD);
      setDone(true);
      return;
    }
    let alive = true;
    const timers: ReturnType<typeof setTimeout>[] = [];
    const later = (fn: () => void, ms: number) => {
      timers.push(setTimeout(() => { if (alive) fn(); }, ms));
    };
    const type = (i: number) => {
      if (i <= WORD.length) {
        later(() => { setQ(WORD.slice(0, i)); type(i + 1); }, 170);
      } else {
        later(() => {
          setDone(true);
          later(() => { setQ(""); setDone(false); type(1); }, 1900);
        }, 170);
      }
    };
    type(1);
    return () => { alive = false; timers.forEach(clearTimeout); };
  }, [reduce]);

  return (
    <div role="img" aria-label="Launcher example: searching fire, Firefox result selected">
      <div aria-hidden="true">
        <div className="flex items-center gap-2 rounded-lg border border-[#26262e] bg-[#0b0b0d] px-3 py-2.5">
          <IconSearch className="size-4 text-zinc-500" />
          <span className="font-mono text-sm text-zinc-200">
            <span>{q}</span>
            <span aria-hidden="true" className="caret-blink ml-0.5 inline-block h-[1em] w-[2px] translate-y-[2px] bg-[#8b8bff]" />
          </span>
          <kbd className="ml-auto rounded border border-[#26262e] px-1.5 py-0.5 font-mono text-[10px] text-zinc-500">
            Ctrl K
          </kbd>
        </div>
        <div className="mt-2 space-y-1">
          {rows.map((row, i) => {
            const Icon = row.icon;
            return (
              <motion.div
                key={row.name}
                initial={{ opacity: 0, y: 8 }}
                animate={done ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
                transition={{ duration: reduce ? 0.01 : 0.25, delay: i * 0.09, ease: "easeOut" }}
                className={`flex items-center gap-3 rounded-lg px-3 py-2.5 ${row.sel ? "bg-[#151532] ring-1 ring-[#2F2FE4]" : "hover:bg-[#1a1a20]"}`}
              >
                <Icon className="size-4 shrink-0 text-[#8b8bff]" />
                <span className={`text-sm ${row.sel ? "text-white" : "text-zinc-300"}`}>
                  {row.match ? (
                    <><span className="font-semibold text-white">{row.match}</span>{row.name.slice(row.match.length)}</>
                  ) : (
                    row.name
                  )}
                </span>
                <span className="ml-auto truncate pl-2 font-mono text-[11px] text-zinc-500">
                  {row.meta}
                </span>
              </motion.div>
            );
          })}
        </div>
        <div className="mt-3 flex gap-4 font-mono text-[11px] text-zinc-500">
          <span>↑↓ to move</span>
          <span>↵ to open</span>
        </div>
      </div>
    </div>
  );
}
