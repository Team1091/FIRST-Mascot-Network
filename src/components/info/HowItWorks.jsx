const steps = [
  {
    number: "01",
    title: "Make an account",
    body: "Sign up with your team name and program. Students and mentors both welcome.",
  },
  {
    number: "02",
    title: "Post your mascot",
    body: "Add a photo and a few lines about the build to the network gallery.",
  },
  {
    number: "03",
    title: "Start a thread",
    body: "Ask a question, share a pattern, or find the team that solved your problem already.",
  },
];

export default function HowItWorks() {
  return (
    <section className="border-b border-border bg-foreground text-background">
      <div className="mx-auto max-w-[1400px] px-4 py-16 sm:px-8 lg:py-24">
        <span className="font-mono text-[11px] uppercase tracking-[0.24em] text-accent">
          03 — How it works
        </span>
        <h2 className="mt-4 font-heading text-4xl font-extrabold uppercase leading-[0.92] tracking-[-0.03em] sm:text-5xl">
          Three moves to get in.
        </h2>

        <div className="mt-12 grid gap-px bg-background/15 md:grid-cols-3">
          {steps.map((step) => (
            <div key={step.number} className="bg-foreground p-7 sm:p-9">
              <span className="font-mono text-xs tracking-[0.2em] text-background/40">{step.number}</span>
              <h3 className="mt-4 font-heading text-xl font-bold uppercase tracking-[0.02em]">{step.title}</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-background/65">{step.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
