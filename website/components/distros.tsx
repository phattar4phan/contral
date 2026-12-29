import { siArchlinux, siCachyos, siDebian, siFedora, siKalilinux, siLinuxmint, siNixos, siPopos, siUbuntu, siZorin } from "simple-icons";

type Distro = { name: string; icon: typeof siNixos };

const distros: Distro[] = [
  { name: "NixOS", icon: siNixos },
  { name: "Ubuntu", icon: siUbuntu },
  { name: "Debian", icon: siDebian },
  { name: "CachyOS", icon: siCachyos },
  { name: "Arch", icon: siArchlinux },
  { name: "Fedora", icon: siFedora },
  { name: "Mint", icon: siLinuxmint },
  { name: "Pop!_OS", icon: siPopos },
  { name: "Zorin OS", icon: siZorin },
  { name: "Kali", icon: siKalilinux },
];

export default function Distros() {
  return (
    <div className="grid h-full auto-rows-fr grid-cols-2 gap-px overflow-hidden rounded-2xl border border-[#26262e] bg-[#26262e] min-[480px]:grid-cols-3 lg:grid-cols-5">
      {distros.map(({ name, icon }) => (
        <div key={name} className="flex flex-col items-center justify-center gap-2 bg-[#101013] px-3 py-5">
          <svg aria-hidden viewBox="0 0 24 24" fill={`#${icon.hex}`} className="size-8 shrink-0"><path d={icon.path} /></svg>
          <span className="text-sm text-zinc-200">{name}</span>
        </div>
      ))}
    </div>
  );
}
