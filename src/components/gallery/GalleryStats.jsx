const programs = ["FRC", "FTC", "FLL"];

function StatCell({ value, label, accent }) {
  return (
    <div className="rounded-lg border border-border bg-card px-4 py-4">
      <div
        className={
          "font-heading text-3xl font-extrabold leading-none tracking-[-0.03em] " +
          (accent ? "text-primary" : "text-foreground")
        }
      >
        {value}
      </div>
      <div className="mt-2 font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
        {label}
      </div>
    </div>
  );
}

export default function GalleryStats({ rows }) {
  if (!rows) {
    return (
      <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="h-[86px] animate-pulse rounded-lg border border-border bg-muted" />
        ))}
      </div>
    );
  }

  const counts = Object.fromEntries(rows.map((row) => [row.program, row.count]));
  const total = rows.reduce((sum, row) => sum + row.count, 0);

  return (
    <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
      <StatCell value={total} label="Mascots in the vault" accent />
      {programs.map((program) => (
        <StatCell key={program} value={counts[program] || 0} label={`${program} mascots`} />
      ))}
    </div>
  );
}
