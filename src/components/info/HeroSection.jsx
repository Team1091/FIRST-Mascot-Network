import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Image } from "@/components/ui/image";
import { Button } from "@/components/ui/button";

const HERO_IMAGE =
  "https://media.base44.com/images/public/6b11932dcb260e94a732253d/371d1c4bafbd7548948070624d6618a7_generated_image.png";

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden border-b border-border">
      <div className="pointer-events-none absolute inset-0 blueprint-grid opacity-60" />
      <div className="relative mx-auto grid max-w-[1400px] gap-10 px-4 py-14 sm:px-8 lg:grid-cols-2 lg:gap-14 lg:py-20">
        <div className="relative">
          <div className="relative aspect-[4/5] w-full overflow-hidden border border-border bg-muted sm:aspect-[5/6]">
            <Image
              src={HERO_IMAGE}
              alt="A cobalt and white robotics mascot in a heroic studio pose"
              className="h-full w-full"
              fittingType="fill"
              focalPointY={0.35}
            />
            <span className="absolute left-0 top-0 h-4 w-4 border-l-2 border-t-2 border-accent" />
            <span className="absolute right-0 top-0 h-4 w-4 border-r-2 border-t-2 border-accent" />
            <span className="absolute bottom-0 left-0 h-4 w-4 border-b-2 border-l-2 border-accent" />
            <span className="absolute bottom-0 right-0 h-4 w-4 border-b-2 border-r-2 border-accent" />
            <div className="absolute bottom-3 left-3 bg-foreground/85 px-2 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-background">
              [x: 42.0 · y: 88.1]
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-center">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-accent" />
            <span className="font-mono text-[11px] uppercase tracking-[0.24em] text-muted-foreground">
              Season 2026 · Open to all FIRST teams
            </span>
          </div>

          <h1 className="mt-5 font-heading text-[13vw] font-extrabold uppercase leading-[0.86] tracking-[-0.045em] text-foreground sm:text-6xl lg:text-[5.2rem]">
            Every team
            <br />
            has a face.
            <br />
            <span className="text-primary">This is where</span>
            <br />
            they meet.
          </h1>

          <p className="mt-6 max-w-lg text-lg leading-relaxed text-muted-foreground">
            The FIRST Mascot Network connects robotics teams and mentors through the characters they
            build, wear, and cheer with — one shared home for mascot photos, craft knowledge, and
            the people behind the suit.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg" className="font-heading uppercase tracking-[0.1em]">
              <Link to="/gallery">
                Explore the gallery <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="font-heading uppercase tracking-[0.1em]">
              <Link to="/threads">Join the threads</Link>
            </Button>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-border pt-5 font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
            <span>FRC</span>
            <span className="h-1 w-1 rounded-full bg-border" />
            <span>FTC</span>
            <span className="h-1 w-1 rounded-full bg-border" />
            <span>FLL</span>
            <span className="h-1 w-1 rounded-full bg-border" />
            <span>Free to join</span>
          </div>
        </div>
      </div>
    </section>
  );
}
