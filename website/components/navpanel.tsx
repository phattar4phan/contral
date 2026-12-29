import { motion } from "framer-motion";
import { IconArrowUpRight, IconTerminal } from "@tabler/icons-react";
import type { NavMenu } from "./navdata";

export default function Navpanel({
  menu,
  controlsId,
  close,
}: {
  menu: NavMenu;
  controlsId: string;
  close: () => void;
}) {
  return (
    <div style={{ width: menu.groups.length > 1 ? "min(640px, calc(100vw - 2rem))" : "min(420px, calc(100vw - 2rem))" }} className="absolute left-1/2 top-full z-50 flex -translate-x-1/2 justify-center pt-4">
      <motion.div
        id={controlsId}
        role="region"
        aria-label={menu.label}
        layoutId="dropdown-surface"
        initial={{ opacity: 0, y: 10, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 10, scale: 0.98 }}
        transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
        className="w-full shrink-0 overflow-hidden rounded-3xl border border-white/10 bg-[color-mix(in_oklab,var(--p-surface)_95%,transparent)] shadow-[0_24px_50px_-12px_rgb(0_0_0/0.55)] backdrop-blur-2xl ring-1 ring-white/[0.04]"
      >
        <motion.div
          layout
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="w-full"
        >
          <div className="px-5 pb-1 pt-4">
            <p className="font-mono text-[11px] uppercase tracking-wider text-cmuted">
              {menu.heading}
            </p>
            {menu.subheading && <p className="mt-0.5 text-xs text-cmuted">{menu.subheading}</p>}
          </div>
          <div className={menu.groups.length > 1 ? "grid grid-cols-1 gap-2 p-3 sm:grid-cols-2" : "grid grid-cols-1 gap-2 p-3"}>
            {menu.groups.map((g) => (
              <div key={g.label}>
                {menu.groups.length > 1 && (
                  <h3 className="px-3 pb-1.5 pt-2 text-[11px] font-semibold uppercase tracking-[1.1px] text-cmuted">{g.label}</h3>
                )}
                <ul className="flex flex-col gap-0.5">
                  {g.items.map((item) => {
                    const Icon = item.icon;
                    const isSuiteTile = ["Launch", "Manager", "Monitor"].includes(item.title);
                    return (
                      <li key={item.title}>
                        <a
                          href={item.href}
                          onClick={close}
                          className="group/tile flex items-start gap-3 rounded-xl p-2.5 transition-colors duration-150 hover:bg-white/[0.06] focus-visible:outline-2 focus-visible:outline-white/60"
                        >
                          <span
                            className="flex size-9 shrink-0 items-center justify-center rounded-lg border transition-transform duration-150 group-hover/tile:scale-105"
                            style={{
                              color: item.tint,
                              background: `color-mix(in oklab, ${item.tint} 12%, transparent)`,
                              borderColor: `color-mix(in oklab, ${item.tint} 35%, transparent)`,
                            }}
                          >
                            {isSuiteTile ? <span aria-hidden="true" style={{ color: item.tint }} className="select-none text-xl leading-none">—</span> : <Icon className="size-5" />}
                          </span>
                          <span className="min-w-0">
                            <span className="flex items-center gap-1.5 text-sm font-medium text-cink">
                              {item.title}
                              {!isSuiteTile && <IconArrowUpRight className="size-3.5 opacity-0 transition group-hover/tile:opacity-60" />}
                            </span>
                            <span className="mt-0.5 block text-xs leading-4 text-cmuted">
                              {item.desc}
                            </span>
                          </span>
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
          <div className="flex items-center justify-between border-t border-white/10 bg-white/[0.03] px-5 py-2.5 text-xs">
            <span className="flex items-center gap-1.5 text-cmuted">
              <IconTerminal className="size-3.5" />
              Contral
            </span>
            <a
              href="#install"
              onClick={close}
              className="flex min-h-[44px] items-center gap-1 font-medium text-cink hover:underline"
            >
              Install Contral
              <IconArrowUpRight className="size-3.5" />
            </a>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
