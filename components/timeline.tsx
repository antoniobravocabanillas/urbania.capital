export function Timeline({ items }: { items: string[][] }) {
  return (
    <div className="space-y-4">
      {items.map(([label, state], index) => (
        <div key={label} className="flex gap-4">
          <div className="flex flex-col items-center">
            <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#ECAD0A]/30 bg-[#ECAD0A]/12 text-xs font-semibold text-[#ffd56a]">
              {index + 1}
            </span>
            {index < items.length - 1 ? <span className="h-10 w-px bg-white/12" /> : null}
          </div>
          <div className="pt-1">
            <p className="font-semibold text-white">{label}</p>
            <p className="mt-1 text-sm text-slate-400">{state}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
