import Launcher from "./launcher";
import Services from "./services";
import Monitor from "./monitor";

const tiles = [
  { id: "launch", name: "Launch", cmd: "$ contral launch firefox", desc: "Type a few letters. Contral matches your desktop entries, previews the exact command, and opens the app on the right workspace.", fig: "launch" },
  { id: "manage", name: "Manage", cmd: "$ contral restart cups", desc: "Start, stop, restart and inspect services from one interface — systemd, OpenRC, runit or dinit, whichever your distro runs.", fig: "services" },
  { id: "monitor", name: "Monitor", cmd: "$ contral monitor", desc: "CPU, memory and service health in one view, with status, history and errors in one place.", fig: "monitor" },
];

export default function Tools() {
  return (
    <section id="tools" className="py-16 md:py-24">
      <div className="container-x">
        <div className="grid gap-6 md:grid-cols-[1.6fr_1fr] md:items-end">
          <h2 className="text-4xl font-black uppercase leading-none tracking-tight md:text-6xl">Three tools.<br />One suite.</h2>
          <p className="max-w-[40ch] text-zinc-400">The launcher, service manager and monitor share one session — discover an app, control a service, watch the machine, without leaving the keyboard.</p>
        </div>
        <div className="mt-12 space-y-6">
          {tiles.map((t) => (
            <article key={t.id} className="grid overflow-hidden border border-white/10 md:grid-cols-2">
              <div className="bg-white/[0.03] p-6 md:p-8">
                <h3 className="text-4xl font-black tracking-tight md:text-5xl">{t.name}</h3>
                <p className="mt-4 max-w-[40ch] text-zinc-400">{t.desc}</p>
                <p className="mt-6 inline-block rounded bg-black px-3 py-2 font-mono text-xs text-[#8b8bff]">{t.cmd}</p>
                <p className="mt-3 font-mono text-[11px] text-zinc-600">Example commands</p>
              </div>
              <div className="flex items-center p-6 md:p-8">
                {t.fig === "launch" ? <div className="w-full"><Launcher /></div> : t.fig === "services" ? <div className="w-full"><Services /></div> : <div className="w-full"><Monitor /></div>}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
