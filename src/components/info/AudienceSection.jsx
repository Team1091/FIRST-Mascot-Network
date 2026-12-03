import { Check } from "lucide-react";

const audiences = [
  {
    tag: "For teams",
    title: "Give your mascot a stage",
    points: [
      "Publish your mascot to a public gallery built for FIRST",
      "Show off the build: materials, mechanisms, and the reveal",
      "Ask for help before competition day, not after",
    ],
  },
  {
    tag: "For mentors",
    title: "Pass the craft forward",
    points: [
      "Share patterns, suppliers, and safety know-how",
      "Answer a rookie team's first mascot question",
      "Keep institutional memory where the next team can find it",
    ],
  },
];

export default function AudienceSection() {
  return (
    <section className="border-b border-border">
      <div className="mx-auto max-w-[1400px] px-4 py-16 sm:px-8 lg:py-24">
        <span className="font-mono text-[11px] uppercase tracking-[0.24em] text-primary">
          02 — Who it's for
        </span>
        <h2 className="mt-4 max-w-2xl font-heading text-4xl font-extrabold uppercase leading-[0.92] tracking-[-0.03em] sm:text-5xl">
          Built for the people in the suit and the people behind it.
        </h2>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {audiences.map((audience) => (
            <div key={audience.tag} className="rounded-lg border border-border bg-card p-7 sm:p-9">
              <span className="inline-block bg-accent px-2.5 py-1 font-heading text-[10px] font-extrabold uppercase tracking-[0.18em] text-accent-foreground">
                {audience.tag}
              </span>
              <h3 className="mt-5 font-heading text-2xl font-bold leading-tight">{audience.title}</h3>
              <ul className="mt-5 space-y-3">
                {audience.points.map((point) => (
                  <li key={point} className="flex gap-3 text-sm leading-relaxed text-muted-foreground">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" strokeWidth={3} />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
