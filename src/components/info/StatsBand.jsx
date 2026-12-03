const stats = [
  { value: "3", label: "Programs covered", detail: "FRC · FTC · FLL" },
  { value: "1", label: "Shared network", detail: "Teams + mentors" },
  { value: "0", label: "Cost to join", detail: "Always free" },
  { value: "2026", label: "Founding season", detail: "Be early" },
];

export default function StatsBand() {
  return (
    <section className="border-b border-border bg-secondary">
      <div className="mx-auto grid max-w-[1400px] grid-cols-2 gap-px bg-border lg:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-secondary px-5 py-8 sm:px-8">
            <div className="font-heading text-4xl font-extrabold tracking-[-0.03em] text-foreground sm:text-5xl">
              {stat.value}
            </div>
            <div className="mt-2 font-heading text-[11px] font-bold uppercase tracking-[0.16em] text-foreground">
              {stat.label}
            </div>
            <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
              {stat.detail}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
