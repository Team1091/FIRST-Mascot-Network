import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";

const ticker = "JOIN THE NETWORK · POST YOUR MASCOT · SHARE THE CRAFT · ";

export default function JoinCta() {
  return (
    <section className="overflow-hidden border-b border-border bg-primary text-primary-foreground">
      <div className="flex overflow-hidden border-b border-accent bg-accent py-3 text-accent-foreground">
        <div className="marquee-track flex shrink-0 whitespace-nowrap font-heading text-sm font-extrabold uppercase tracking-[0.24em]">
          <span>{ticker.repeat(3)}</span>
          <span>{ticker.repeat(3)}</span>
        </div>
      </div>

      <div className="mx-auto max-w-[1400px] px-4 py-16 text-center sm:px-8 lg:py-20">
        <h2 className="mx-auto max-w-3xl font-heading text-4xl font-extrabold uppercase leading-[0.92] tracking-[-0.035em] sm:text-6xl">
          Bring your character to the network.
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-primary-foreground/75">
          Founding teams get their mascot in the gallery and a seat in the threads from day one.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button asChild size="lg" className="bg-background text-foreground hover:bg-background/90 font-heading uppercase tracking-[0.1em]">
            <Link to="/register">Create your account</Link>
          </Button>
          <Button
            asChild
            size="lg"
            variant="outline"
            className="border-primary-foreground/40 bg-transparent text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground font-heading uppercase tracking-[0.1em]"
          >
            <Link to="/gallery">See the gallery</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
