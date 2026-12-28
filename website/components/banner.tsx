import { useState } from "react";
import { IconArrowRight, IconSpeakerphone, IconX } from "@tabler/icons-react";

export default function Banner() {
  const [hidden, setHidden] = useState(false);

  if (hidden) return null;

  return (
    <div className="relative border-y border-[#2F2FE4]/40 bg-[color-mix(in_oklab,#2F2FE4_20%,#0b0b0d)] text-[#cfcfff]">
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
        onClick={() => setHidden(true)}
        className="absolute right-2 top-1/2 flex size-11 -translate-y-1/2 items-center justify-center rounded-md transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2"
      >
        <IconX className="size-4" />
      </button>
    </div>
  );
}
