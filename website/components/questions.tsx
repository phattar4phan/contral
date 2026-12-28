"use client";

import { useState } from "react";
import type { ReactNode } from "react";
import { IconChevronDown } from "@tabler/icons-react";

const qa: { q: string; a: ReactNode }[] = [
  { q: "Which init systems can Contral manage?", a: "Systemd, OpenRC, runit and dinit." },
  { q: "How does the Contral launcher work?", a: "It finds apps on the system and opens the selected app." },
  { q: "What does the Contral monitor do?", a: "It shows monitoring for the system in the Contral window." },
  {
    q: "How do I install Contral?",
    a: (
      <>
        Run{" "}
        <code className="font-mono text-[13px] text-zinc-200">
          curl -fsSL https://contral.dev/install.sh | sh
        </code>{" "}
        on Linux.
      </>
    ),
  },
];

export default function Questions() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="questions" className="border-t border-white/10 py-16 md:py-24">
      <div className="container-x">
        <div className="faq-in mx-auto grid w-full max-w-5xl grid-cols-1 border-y border-white/10 md:grid-cols-2 md:border-x">
          <div className="flex flex-col gap-4 border-b border-white/10 px-6 pb-6 pt-12 md:border-b-0 md:border-r md:px-10 md:py-16">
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
          <div className="flex flex-col justify-center px-6 py-4 md:px-8">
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
