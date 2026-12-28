import { IconCheck } from "@tabler/icons-react";

const rows = ["systemd", "OpenRC", "runit", "dinit"];

export default function Suite() {
  return (
    <section id="suite" className="border-t border-white/10 py-16 md:py-24">
      <div className="container-x">
        <div className="grid gap-6 md:grid-cols-[1.6fr_1fr] md:items-end">
          <h2 className="text-4xl font-black uppercase leading-none tracking-tight md:text-6xl">Every init system.<br />One manager.</h2>
          <p className="max-w-[40ch] text-zinc-400">Contral speaks to systemd, OpenRC, runit and dinit directly, so your workflow stays the same when your distro changes.</p>
        </div>
        <div className="mt-12 overflow-x-auto rounded-2xl border border-white/10 bg-white/[0.02]">
          <table className="w-full min-w-[560px] text-left text-sm">
            <thead>
              <tr className="border-b border-white/10 bg-white/5 font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                <th className="px-5 py-3 font-medium">Init system</th>
                {["Start & stop", "Restart", "Inspect", "Monitor"].map((h) => (
                  <th key={h} className="px-5 py-3 text-center font-medium">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r} className="border-b border-white/5 last:border-0 hover:bg-white/[0.03]">
                  <td className="px-5 py-4 font-medium text-white">{r}</td>
                  {[0, 1, 2, 3].map((i) => (
                    <td key={i} className="px-5 py-4 text-center">
                      <IconCheck className="inline size-4 text-[#8b8bff]" aria-label="supported" />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4 font-mono text-xs text-zinc-500">Service control through one interface, whichever init your distro uses.</p>
      </div>
    </section>
  );
}
