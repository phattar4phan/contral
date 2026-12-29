const cols = [
  {
    title: "Suite",
    links: [
      ["Launcher", "#tools"],
      ["Service manager", "#suite"],
      ["Monitor", "#tools"],
    ],
  },
  {
    title: "Resources",
    links: [
      ["GitHub", "https://github.com/phattar4phan/contral"],
      ["Releases", "https://github.com/phattar4phan/contral/releases"],
      ["About", "#top"],
      ["CLI/GUI", "#tools"],
    ],
  },
  {
    title: "Guide",
    links: [
      ["Installation", "#install"],
      ["Troubleshoot", "#questions"],
      ["Documentations", "https://github.com/phattar4phan/contral"],
    ],
  },
] as const;

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#0b0b0d]">
      <div className="container-x pt-14">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <p className="flex items-center gap-2.5"><svg aria-hidden="true" viewBox="64 64 128 128" className="size-8 shrink-0"><path fill="#2F2FE4" d="M128 64h64v64h-64Z M64 128h64v64H64Z"/></svg><span className="text-2xl font-semibold text-white">Contral</span></p>
            <p className="mt-3 max-w-[32ch] text-sm leading-relaxed text-zinc-500">
              Launcher, service manager and monitor for Linux.
            </p>
          </div>
          {cols.map(({ title, links }) => (
            <nav key={title} aria-label={title}>
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-zinc-500">
                {title}
              </p>
              <ul className="mt-4 space-y-0.5">
                {links.map(([label, href]) => (
                  <li key={`${label}-${href}`}>
                    <a
                      className="inline-flex items-center py-1 text-sm text-zinc-400 transition hover:text-white"
                      href={href}
                    >
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <div className="mt-12 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-white/5 pt-5 text-sm text-zinc-500">
          <p>© 2026 Contral contributors</p>
          <a
            href="mailto:hello@contral.dev"
            className="inline-flex min-h-[44px] items-center transition hover:text-white"
          >
            hello@contral.dev
          </a>
        </div>
      </div>
      <div aria-hidden="true" className="overflow-hidden">
        <p className="translate-y-[16%] select-none bg-gradient-to-b from-white/25 via-white/10 to-transparent bg-clip-text text-center text-[clamp(5rem,21vw,16rem)] font-extrabold leading-[0.82] tracking-tight text-transparent">
          Contral
        </p>
      </div>
    </footer>
  );
}
