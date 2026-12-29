import Copybutton from "./copybutton";

const steps = [
  { n: "01", t: "Run the command", d: "Run the command to install Contral." },
  { n: "02", t: "Open Contral", d: "Start device setup with CLI." },
  { n: "03", t: "Pick a tool", d: "Pick any tools you wished to use, 3 currently available." },
] as const;

export default function Install() {
  return (
    <section id="install" className="relative overflow-hidden bg-[#2F2FE4] text-white">
      <div className="container-x relative z-10 pb-16 pt-16 md:pb-24 md:pt-24">
        <h2 className="max-w-[14ch] text-4xl font-black uppercase leading-[0.95] tracking-tight md:text-6xl">
          Put Contral on your Linux machine.
        </h2>
        <p className="mt-5 max-w-[44ch] font-medium leading-relaxed text-white/80">
          Run the install script, open the launcher, and pick a tool — discovering apps, managing services and watching the machine.
        </p>
        <div className="cut-slab mt-8 flex h-[60px] max-w-xl items-stretch bg-black text-white">
          <span className="grid w-12 place-items-center font-mono text-[#8b8bff]">$</span>
          <code className="min-w-0 flex-1 self-center overflow-x-auto whitespace-nowrap font-mono text-sm">
            curl -fsSL https://contral.dev/install.sh | sh
          </code>
          <Copybutton text="curl -fsSL https://contral.dev/install.sh | sh" label="Copy install command" />
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-3">
          {steps.map((s) => (
            <div key={s.n} className="border-t-2 border-white/30 pt-4">
              <p className="font-mono text-xs text-white/60">{s.n}</p>
              <h3 className="mt-2 font-semibold">{s.t}</h3>
              <p className="mt-1 text-sm leading-relaxed text-white/75">{s.d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
