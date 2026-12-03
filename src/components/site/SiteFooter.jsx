import { Link } from "@tanstack/react-router";

export default function SiteFooter() {
  return (
    <footer className="border-t border-border bg-foreground text-background">
      <div className="mx-auto max-w-[1400px] px-4 py-14 sm:px-8">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-sm bg-accent font-mono text-[11px] font-bold tracking-tighter text-accent-foreground">
                FMN
              </span>
              <span className="font-heading text-sm font-extrabold uppercase tracking-[0.16em]">
                FIRST Mascot Network
              </span>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-background/60">
              A community built to connect FIRST teams and mentors through the mascots they create,
              wear, and cheer with.
            </p>
            <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.2em] text-background/40">
              FRC · FTC · FLL · Season 2026
            </p>
          </div>

          <div>
            <h3 className="font-heading text-[11px] font-bold uppercase tracking-[0.2em] text-background/50">
              Explore
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li><Link to="/" className="text-background/80 transition-colors hover:text-accent">Information</Link></li>
              <li><Link to="/gallery" className="text-background/80 transition-colors hover:text-accent">Mascot gallery</Link></li>
              <li><Link to="/threads" className="text-background/80 transition-colors hover:text-accent">Threads</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-heading text-[11px] font-bold uppercase tracking-[0.2em] text-background/50">
              Get involved
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li><Link to="/register" className="text-background/80 transition-colors hover:text-accent">Create an account</Link></li>
              <li><Link to="/threads" className="text-background/80 transition-colors hover:text-accent">Ask a question</Link></li>
              <li><Link to="/gallery" className="text-background/80 transition-colors hover:text-accent">Post your mascot</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-background/15 pt-6 text-[11px] uppercase tracking-[0.18em] text-background/40 sm:flex-row sm:items-center sm:justify-between">
          <span>© 2026 FIRST Mascot Network</span>
          <span>Made by teams and mentors in the FIRST community</span>
        </div>
      </div>
    </footer>
  );
}
