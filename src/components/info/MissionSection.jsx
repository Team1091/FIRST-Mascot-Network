import { Camera, MessagesSquare, Users } from "lucide-react";

const pillars = [
  {
    icon: Camera,
    title: "Show the character",
    body: "A permanent home for team mascots: the full suit, the detail shots, the build notes, and the story of how it came to life.",
  },
  {
    icon: MessagesSquare,
    title: "Trade the craft",
    body: "Patterns, foam sources, cooling tips, and pit-tested fixes. Live threads where builders and handlers compare notes in real time.",
  },
  {
    icon: Users,
    title: "Find your people",
    body: "Mentors and students across regions who care about the same thing: a mascot that makes a gym full of people lose their minds.",
  },
];

export default function MissionSection() {
  return (
    <section className="border-b border-border">
      <div className="mx-auto max-w-[1400px] px-4 py-16 sm:px-8 lg:py-24">
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div>
            <span className="font-mono text-[11px] uppercase tracking-[0.24em] text-primary">
              01 — The mission
            </span>
            <h2 className="mt-4 font-heading text-4xl font-extrabold uppercase leading-[0.92] tracking-[-0.03em] sm:text-5xl">
              Mascots are how a team gets remembered.
            </h2>
          </div>
          <p className="text-lg leading-relaxed text-muted-foreground lg:pt-14">
            Builders pour hundreds of hours into a robot, and the mascot is what the crowd actually
            chants for. The FIRST Mascot Network exists so that work has somewhere to live — shared,
            searchable, and celebrated by the people who understand exactly how hard it was.
          </p>
        </div>

        <div className="mt-12 grid gap-px border border-border bg-border sm:grid-cols-3">
          {pillars.map((pillar) => (
            <div key={pillar.title} className="bg-card p-7">
              <pillar.icon className="h-6 w-6 text-primary" strokeWidth={1.75} />
              <h3 className="mt-5 font-heading text-base font-bold uppercase tracking-[0.06em]">
                {pillar.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">{pillar.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
