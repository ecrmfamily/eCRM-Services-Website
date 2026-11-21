const rows = [
  ["Northwind portal", "In review", "Ayesha"],
  ["Atlas field app", "Building", "Omar"],
  ["City ops system", "Live", "Hina"],
];

export function CrmMockup({
  title = "Workspace",
}: {
  title?: string;
}) {
  return (
    <div className="relative" aria-hidden="true">
      <div className="pointer-events-none absolute -top-8 -left-8 h-32 w-32 rounded-full bg-primary/20 blur-3xl" />
      <div className="float-slow relative overflow-hidden rounded-2xl border border-white/80 bg-white shadow-[0_30px_70px_-28px_rgb(0_157_224/0.55)] ring-1 ring-primary/20">
        <div className="flex items-center gap-2 border-b border-black/5 bg-surface px-4 py-3">
          <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
          <span className="ml-2 text-xs font-medium text-muted">{title}</span>
        </div>
        <div className="grid grid-cols-[88px_1fr] sm:grid-cols-[128px_1fr]">
          <div className="space-y-2 bg-ink p-3 text-white">
            <div className="mb-4 flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-sm font-bold text-ink">
              e
            </div>
            {["Overview", "Clients", "Work", "Tasks"].map((item, index) => (
              <div
                key={item}
                className={`rounded-lg px-2 py-1.5 text-[11px] sm:text-xs ${index === 0 ? "bg-white/10" : "text-white/70"}`}
              >
                {item}
              </div>
            ))}
          </div>
          <div className="space-y-3 p-3 sm:p-4">
            <div className="grid grid-cols-3 gap-2">
              {[
                ["Active", "18"],
                ["Review", "6"],
                ["Shipped", "12"],
              ].map(([label, value]) => (
                <div key={label} className="rounded-xl bg-surface px-2 py-2">
                  <p className="text-[10px] text-muted sm:text-xs">{label}</p>
                  <p className="text-sm font-semibold text-ink sm:text-base">{value}</p>
                </div>
              ))}
            </div>
            <div className="overflow-hidden rounded-xl border border-black/5">
              {rows.map(([name, status, owner]) => (
                <div
                  key={name}
                  className="grid grid-cols-[1fr_auto] gap-2 border-b border-black/5 px-3 py-2 text-[11px] last:border-0 sm:text-xs"
                >
                  <span className="font-medium text-ink">{name}</span>
                  <span className="text-muted">
                    {status} · {owner}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
