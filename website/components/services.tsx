const rows = [
  { name: "firefox.service", init: "systemd", st: "Running", dot: "bg-emerald-400", text: "text-emerald-300" },
  { name: "dbus.service", init: "systemd", st: "Restarted", dot: "bg-sky-400", text: "text-sky-300" },
  { name: "cups.service", init: "systemd", st: "Failed", dot: "bg-red-400", text: "text-red-300" },
  { name: "agetty.service", init: "runit", st: "Running", dot: "bg-emerald-400", text: "text-emerald-300" },
];

export default function Services() {
  return (
    <div>
      <p className="mb-1 font-mono text-[11px] uppercase tracking-wider text-zinc-500">
        Services · example session
      </p>
      <div className="divide-y divide-[#1a1a20]">
        {rows.map((row) => (
          <div key={row.name} className="flex items-center gap-3 py-3">
            <span className={`size-2 shrink-0 rounded-full ${row.dot}`} />
            <span className="truncate font-mono text-sm text-zinc-200">{row.name}</span>
            <span className="font-mono text-[11px] uppercase text-zinc-500">{row.init}</span>
            <span className={`ml-auto shrink-0 text-xs ${row.text}`}>{row.st}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
