import Launcher from "./launcher";
import Services from "./services";
import Monitor from "./monitor";

const tiles = [
  { id: "launch", name: "Launch", cmd: "$ contral launch firefox", desc: "Manage your installed applications easier, view it's package manager, where it came from and other metadatas about it. You can launch from Contral Launch too.", fig: "launch" },
  { id: "manage", name: "Manage", cmd: "$ contral restart cups", desc: "Manage your system easily, Contral Manage supported systemd/runit/dinit/openRC", fig: "services" },
  { id: "monitor", name: "Monitor", cmd: "$ contral monitor", desc: "Like a Windows task manager but right on your owned Linux distro. btop-styled and accessible via URL address.", fig: "monitor" },
];

export default function Tools() {
  return (
    <section id="tools" className="py-16 md:py-24">
      <div className="container-x grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
        <div className="self-start lg:sticky lg:top-28">
          <h2 className="text-4xl font-black uppercase leading-none tracking-tight md:text-6xl">Enhance<br />Your<br />Workflow.</h2>
          <p className="mt-6 max-w-md leading-relaxed text-zinc-400">Contral provide utilities to enhance linux workflow, including Monitor, Manager and Launch</p>
        </div>
        <div className="space-y-6">
          {tiles.map((t) => (
            <article key={t.id} className="border border-[#26262e] bg-[#101013] p-6">
              <h3 className="text-3xl font-black tracking-tight md:text-4xl">{t.name}</h3>
              <p className="mt-3 max-w-[52ch] text-sm leading-relaxed text-zinc-400">{t.desc}</p>
              <div className="mt-4">
                <p className="inline-block rounded bg-black px-3 py-2 font-mono text-xs text-[#8b8bff]">{t.cmd}</p>
                <span className="ml-3 font-mono text-[11px] text-zinc-600">Example commands</span>
              </div>
              <div className="mt-6">
                {t.fig === "launch" ? <Launcher /> : t.fig === "services" ? <Services /> : <Monitor />}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
