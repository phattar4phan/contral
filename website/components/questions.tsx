"use client";

import { useState } from "react";
import type { ReactNode } from "react";
import { IconChevronDown } from "@tabler/icons-react";

const code = (t: ReactNode) => <code className="font-mono text-[13px] text-zinc-200">{t}</code>;
const qa: { q: string; a: ReactNode }[] = [
  { q: "How do I install Contral?", a: <>Run {code("curl -fsSL https://contral.dev/install.sh | sh")} on Linux.</> },
  { q: "Does Contral work on both Wayland and X11?", a: "Yes — Contral auto-detects whether you are on Wayland or X11." },
  { q: "How do I open Contral?", a: <>Type {code("cnt")} in your terminal. {code("contral")} works too — both names run the same command.</> },
  { q: "Which distros are supported?", a: "NixOS, Ubuntu, Debian, CachyOS, Arch, Fedora, Mint, Pop!_OS, Zorin OS, and Kali." },
  { q: "Will Contral replace my init system?", a: "No — Contral only manages services on the init system already running your system. It never replaces it." },
  { q: "Where is the config file?", a: <>Contral is configured with Lua at {code("~/.config/contral/control.lua")}.</> },
  { q: "Is the install script safe? Can I build from source?", a: <>Read the install script before running it — the source is on GitHub at <a href="https://github.com/phattar4phan/contral" className="underline underline-offset-2 hover:text-white">github.com/phattar4phan/contral</a>. From-source build instructions are coming soon.</> },
  { q: "How do I uninstall Contral?", a: <>Run {code("cnt uninstall")} — it removes Contral and the files it generated.</> },
  { q: "What does the monitor show?", a: "CPU, memory and service health in the Contral window. The full metric list is still being finalized." },
  { q: "Is there a CLI as well as a GUI?", a: "Yes — Contral is mainly GUI, and the CLI can do the same things. The visualization may be TUI instead; the final form is still being decided." },
  { q: "Is Contral free and open source?", a: "Yes — Contral is free and open source under the GNU AGPLv3 license." },
];

export default function Questions() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="questions" className="border-t border-white/10 py-16 md:py-24">
      <div className="container-x">
        <div className="faq-in grid w-full grid-cols-1 border-y border-white/10 md:grid-cols-2 md:border-x lg:grid-cols-[0.85fr_1.15fr]">
          <div className="flex flex-col gap-4 self-start border-b border-white/10 px-6 pb-6 pt-12 md:border-b-0 md:border-r md:px-10 md:py-10 lg:sticky lg:top-28">
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-zinc-400">FAQ</span>
            <h2 className="text-4xl font-black uppercase leading-[0.95] tracking-tight md:text-5xl">
              Questions, answered.
            </h2>
            <p className="max-w-sm text-sm leading-relaxed text-zinc-400">
              Answers about init systems, the launcher and the monitor. Still stuck?{" "}
              <a href="mailto:hello@contral.dev" className="text-[#8b8bff] underline underline-offset-2 hover:text-white">
                Reach out
              </a>{" "}
              and we’ll walk you through it.
            </p>
          </div>
          <div className="flex flex-col justify-start px-6 py-4 md:px-8 md:py-10">
            <div className="w-full">
              {qa.map((item, i) => {
                const isOpen = open === i;
                return (
                  <div key={item.q} className="border-b border-white/10 last:border-b-0">
                    <h3>
                      <button
                        type="button"
                        id={`faq-btn-${i}`}
                        aria-expanded={isOpen}
                        aria-controls={`faq-panel-${i}`}
                        onClick={() => setOpen(isOpen ? null : i)}
                        className="flex min-h-11 w-full items-start justify-between gap-4 rounded-md py-4 text-left text-base font-medium text-white transition-colors duration-200 hover:underline hover:decoration-white/40 hover:underline-offset-4 focus-visible:outline-2 focus-visible:outline-[#8b8bff]"
                      >
                        <span>{item.q}</span>
                        <IconChevronDown
                          aria-hidden="true"
                          className={`mt-1 size-4 shrink-0 text-zinc-500 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
                        />
                      </button>
                    </h3>
                    <div
                      id={`faq-panel-${i}`}
                      role="region"
                      aria-labelledby={`faq-btn-${i}`}
                      className="grid transition-[grid-template-rows] duration-200 motion-reduce:transition-none"
                      style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}
                    >
                      <div className="overflow-hidden">
                        <div className="pb-5 pr-8 text-[15px] leading-relaxed text-zinc-400">{item.a}</div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
