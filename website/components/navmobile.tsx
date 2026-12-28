import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { IconArrowRight, IconChevronDown } from "@tabler/icons-react";
import { menus } from "./navdata";

export default function Navmobile({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [expanded, setExpanded] = useState<boolean[]>([true, true]);
  const firstRef = useRef<HTMLAnchorElement>(null);
  const toggle = (i: number) => setExpanded((p) => p.map((x, j) => (j === i ? !x : x)));

  useEffect(() => {
    if (!open) return;
    firstRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      onClose();
      document.getElementById("nav-hamburger")?.focus();
    };
    const onResize = () => { if (window.innerWidth >= 1024) onClose(); };
    document.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [open, onClose]);

  const row = "flex min-h-11 items-center rounded-lg px-3 text-base font-medium text-white transition-colors hover:bg-white/5 focus-visible:outline-2 focus-visible:outline-[#8b8bff]";

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.button type="button" aria-label="Close menu" onClick={onClose} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }} className="fixed inset-0 z-[1] cursor-default bg-transparent backdrop-blur-xl lg:hidden" />
          <motion.div id="mobile-nav" role="dialog" aria-label="Navigation" initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }} className="absolute inset-x-0 top-full z-50 border-b border-white/10 bg-csurface shadow-2xl lg:hidden">
            <div className="container-x max-h-[calc(100dvh-8rem)] overflow-y-auto py-3">
              <a ref={firstRef} href="#top" onClick={onClose} className={row}>About</a>
              {menus.map((m, i) => (
                <div key={m.id} className="mt-1">
                  <button type="button" id={`mobile-${m.id}-btn`} aria-expanded={expanded[i]} aria-controls={`mobile-${m.id}-panel`} onClick={() => toggle(i)} className={`${row} w-full justify-between`}>
                    <span>{m.label}</span>
                    <IconChevronDown aria-hidden className={`size-4 text-zinc-400 transition-transform duration-200 ${expanded[i] ? "rotate-180" : ""}`} />
                  </button>
                  <div id={`mobile-${m.id}-panel`} role="region" aria-labelledby={`mobile-${m.id}-btn`} className="grid transition-[grid-template-rows] duration-200 motion-reduce:transition-none" style={{ gridTemplateRows: expanded[i] ? "1fr" : "0fr" }}>
                    <div className="overflow-hidden">
                      <div className="pb-2 pl-3 pt-1">
                        {m.groups.flatMap((g) => g.items).map((item) => {
                          return (
                            <a key={item.title} href={item.href} onClick={onClose} className="flex min-h-11 items-center gap-3 rounded-lg px-3 py-2 text-[15px] text-zinc-200 transition-colors hover:bg-white/5 focus-visible:outline-2 focus-visible:outline-[#8b8bff]">
                              <span aria-hidden="true" style={{color:item.tint}} className="grid w-5 shrink-0 select-none place-items-center text-lg leading-none">—</span>
                              {item.title}
                            </a>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
              <a href="#questions" onClick={onClose} className={row}>Guides</a>
              <a href="#install" onClick={onClose} className="flex min-h-11 items-center justify-between rounded-lg px-3 text-base font-semibold text-[#8b8bff] transition-colors hover:bg-white/5 focus-visible:outline-2 focus-visible:outline-[#8b8bff]">
                <span>Installation</span>
                <IconArrowRight aria-hidden className="size-4" />
              </a>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
