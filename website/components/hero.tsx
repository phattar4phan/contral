"use client";

import { IconArrowRight, IconRobot } from "@tabler/icons-react";
import PixelVideo from "./pixelvideo";
import Copybutton from "./copybutton";
import Wake from "./wake";

const INSTALL_CMD = "curl -fsSL https://contral.dev/install.sh | sh";
const AGENT_PROMPT = "Set up Contral on my Linux machine: run `curl -fsSL https://contral.dev/install.sh | sh`, verify the install succeeded, then walk me through launching an app, managing a service, and opening the monitor.";

export default function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-[#26262e]">
      <Wake />
      <div className="container-x relative z-10 grid items-center gap-10 pb-16 pt-10 lg:grid-cols-[1.02fr_1fr] lg:gap-14">
        <div className="hero-left min-w-0">
          <h1 className="font-black uppercase leading-[0.95] tracking-tight text-[clamp(2.9rem,7vw,6rem)]">
            Launch.<br />Manage.<br /><span className="text-[#2F2FE4]">Monitor.</span>
          </h1>
          <p className="mt-5 max-w-[46ch] text-base font-medium leading-relaxed text-zinc-400 md:text-lg">
            Contral discovers your apps, manages services on systemd, OpenRC, runit and dinit, and watches CPU, memory and service health — one suite for your whole Linux session.
          </p>
          <div className="cut-slab mt-8 flex h-[60px] max-w-xl items-stretch bg-[#121214] ring-1 ring-[#26262e]">
            <span className="grid w-12 place-items-center font-mono text-[#8b8bff]">$</span>
            <code className="min-w-0 flex-1 self-center overflow-x-auto whitespace-nowrap font-mono text-sm text-zinc-100">{INSTALL_CMD}</code>
            <Copybutton text={INSTALL_CMD} label="Copy install command" />
          </div>
          <p className="mt-3 font-mono text-xs text-zinc-500">
            Linux and other distros. <a href="#install" className="underline underline-offset-2 hover:text-zinc-300">See Guide</a>
          </p>
          <hr className="mt-6 border-[#26262e]" />
          <div className="mt-5 max-w-xl">
            <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">Copy to your agents</p>
            <div className="cut-slab mt-2 flex h-[52px] items-stretch bg-[#121214] ring-1 ring-[#26262e]">
              <span className="grid w-12 shrink-0 place-items-center text-[#8b8bff]"><IconRobot className="size-4" /></span>
              <span className="min-w-0 flex-1 self-center truncate font-mono text-xs text-zinc-400">Set up Contral for me: run curl -fsSL https://contral.dev/install.sh | sh, then verify it and show me the basics.</span>
              <Copybutton text={AGENT_PROMPT} label="Copy setup prompt for your agent" />
            </div>
          </div>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href="#install" className="cut-btn group inline-flex h-11 items-center gap-2 bg-[#2F2FE4] px-5 text-sm font-semibold text-white transition hover:brightness-125">
              Install Contral<IconArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
            </a>
            <a href="#tools" className="cut-btn inline-flex h-11 items-center bg-[#1a1a20] px-5 text-sm font-semibold text-white ring-1 ring-[#26262e] transition hover:bg-[#26262e]">See the tools</a>
          </div>
        </div>
        <div className="min-w-0" />
      </div>
      <PixelVideo />
    </section>
  );
}
