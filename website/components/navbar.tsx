"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { AnimatePresence } from "framer-motion";
import Banner from "./banner";
import Navbutton from "./navbutton";
import Navmobile from "./navmobile";
import Navpanel from "./navpanel";
import { IconMenu2 } from "@tabler/icons-react";
import { menus, plainLinks, type NavMenu } from "./navdata";

export default function Navbar() {
  const [activeId, setActiveId] = useState<string | null>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [lastMenu, setLastMenu] = useState<NavMenu | null>(null);
  const [mobile, setMobile] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const skipOpen = useRef(false);

  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);

  const clearTimer = () => { if (timer.current) clearTimeout(timer.current); timer.current = null; };
  const openMenu = (menu: NavMenu) => { clearTimer(); setLastMenu(menu); setHoveredId(menu.id); setActiveId(menu.id); };
  const closeNow = () => { clearTimer(); setActiveId(null); };
  const scheduleClose = () => { setHoveredId(null); clearTimer(); timer.current = setTimeout(() => setActiveId(null), 180); };
  const handleFocus = (menu: NavMenu) => {
    if (skipOpen.current) { skipOpen.current = false; setHoveredId(menu.id); return; }
    openMenu(menu);
  };
  const handleKeyDown = (e: KeyboardEvent) => {
    if (e.key !== "Escape" || !activeId) return;
    const id = activeId;
    closeNow();
    skipOpen.current = true;
    document.getElementById(`nav-btn-${id}`)?.focus();
  };

  return (
    <>
      <div className="site-header sticky top-0 z-50 w-full">
        <header className="relative z-[2] border-b border-white/5 bg-[color-mix(in_oklab,var(--p-bg)_80%,transparent)] backdrop-blur-xl">
          <div className="container-x flex h-16 items-center justify-between gap-3">
            <a className="skip-link" href="#top">Skip to content</a>
            <div className="header-left flex items-center gap-3 border-none">
              <a href="#top" className="flex min-h-[44px] items-center gap-2 text-lg font-bold text-cink">
                <svg aria-hidden="true" viewBox="64 64 128 128" className="size-8 shrink-0"><path fill="#2F2FE4" d="M128 64h64v64h-64Z M64 128h64v64H64Z"/></svg> Contral
              </a>
              <nav aria-label="Main" className="relative hidden border-none lg:flex" onMouseLeave={scheduleClose} onKeyDown={handleKeyDown}>
                <div className="flex items-center gap-1 border-none" onMouseEnter={clearTimer}>
                  {menus.map((m) => (
                    <Navbutton key={m.id} menu={m} controlsId="nav-panel" isOpen={activeId === m.id} isHovered={hoveredId === m.id} onEnter={() => openMenu(m)} onFocus={() => handleFocus(m)} onClick={() => (activeId === m.id ? closeNow() : openMenu(m))} />
                  ))}
                  {plainLinks.map((l) => (
                    <a key={l.label} id={l.label === "About" ? "nav-about" : undefined} href={l.href} className="flex min-h-[44px] items-center rounded-full px-4 text-[13px] font-medium text-cmuted transition-colors duration-200 hover:text-cink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/60" onMouseEnter={() => { clearTimer(); setHoveredId(null); setActiveId(null); }}>{l.label}</a>
                  ))}
                </div>
                <AnimatePresence>
                  {activeId && lastMenu && <Navpanel key="panel" menu={lastMenu} controlsId="nav-panel" close={closeNow} />}
                </AnimatePresence>
              </nav>
            </div>
            <div className="flex items-center gap-2">
              <a href="#install" className="hidden min-h-[44px] items-center rounded-full bg-caccent px-4 text-sm font-medium text-white transition hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-caccent sm:inline-flex">Install Contral</a>
              <button type="button" id="nav-hamburger" aria-label="Open menu" aria-expanded={mobile} aria-controls="mobile-nav" className="mr-[calc(24px-clamp(1.25rem,4vw,2.5rem))] grid size-11 place-items-center rounded-full text-cink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/60 lg:hidden" onClick={() => setMobile(true)}><IconMenu2 aria-hidden="true" className="size-5 text-cink" /></button>
            </div>
          </div>
        </header>
        <Banner />
        <Navmobile open={mobile} onClose={() => setMobile(false)} />
      </div>
    </>
  );
}
