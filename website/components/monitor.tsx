const heights = [
  32, 45, 38, 52, 44, 60, 41, 55, 48, 66, 39, 50, 58, 43, 62, 47, 70, 52, 44, 59,
  65, 51, 40, 57, 68, 49, 63, 54,
];

export default function Monitor() {
  return (
    <div>
      <div className="flex items-baseline justify-between gap-3">
        <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
          Monitor
        </p>
        <span className="shrink-0 font-mono text-sm text-white">12 services running</span>
      </div>
      <div className="mt-4 flex h-36 items-end gap-[3px]">
        {heights.map((h, i) => (
          <div
            key={i}
            style={{ height: `${h}%` }}
            className={`flex-1 rounded-t-sm ${i % 6 === 5 ? "bg-[#2F2FE4]" : "bg-[#34343f]"}`}
          />
        ))}
      </div>
      <div className="mt-2 flex justify-between font-mono text-[10px] text-zinc-500">
        <span>1m ago</span>
        <span>now</span>
      </div>
    </div>
  );
}
