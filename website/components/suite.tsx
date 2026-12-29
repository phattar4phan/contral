import Distros from "./distros";

export default function Suite() {
  return (
    <section id="suite" className="border-t border-white/10 py-16 md:py-24">
      <div className="container-x grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
        <div className="self-start lg:sticky lg:top-28">
          <h2 className="text-4xl font-black uppercase leading-none tracking-tight md:text-6xl">Any popular distro supported.</h2>
          <p className="mt-6 max-w-md leading-relaxed text-zinc-400">Contral aimed to supported any popular distro, so there will be no frustration about distro not supported.</p>
        </div>
        <div className="h-full min-w-0">
          <Distros />
        </div>
      </div>
    </section>
  );
}
