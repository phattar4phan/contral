import { motion } from "framer-motion";
import { IconChevronDown } from "@tabler/icons-react";
import type { NavMenu } from "./navdata";

export default function Navbutton({
  menu,
  isOpen,
  isHovered,
  onEnter,
  onFocus,
  onClick,
  controlsId,
}: {
  menu: NavMenu;
  isOpen: boolean;
  isHovered: boolean;
  onEnter: () => void;
  onFocus: () => void;
  onClick: () => void;
  controlsId: string;
}) {
  return (
    <button
      id={`nav-btn-${menu.id}`}
      type="button"
      aria-haspopup="true"
      aria-expanded={isOpen}
      aria-controls={controlsId}
      onMouseEnter={onEnter}
      onFocus={onFocus}
      onClick={onClick}
      className={
        "relative z-10 flex min-h-[44px] items-center gap-1.5 rounded-full px-4 py-2 text-[13px] font-medium tracking-tight transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/60 " +
        (isOpen || isHovered ? "text-cink" : "text-cmuted hover:text-cink")
      }
    >
      {isHovered && (
        <motion.div
          layoutId="hover-pill"
          className="absolute inset-0 z-[-1] rounded-full bg-white/10"
          transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
        />
      )}
      <span>{menu.label}</span>
      <IconChevronDown
        className={`size-3.5 transition-transform duration-200 ${isOpen ? "rotate-180 text-cink" : ""}`}
      />
    </button>
  );
}
