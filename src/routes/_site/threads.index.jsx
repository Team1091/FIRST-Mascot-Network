import { useCallback, useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Plus, Radio } from "lucide-react";
import { base44 } from "@/api/base44Client";
import { useAuth } from "@/lib/AuthContext";
import { Button } from "@/components/ui/button";
import ThreadListItem from "@/components/threads/ThreadListItem";
import NewThreadDialog, { CATEGORIES } from "@/components/threads/NewThreadDialog";

export const Route = createFileRoute("/_site/threads/")({
  head: () => ({
    meta: [
      { title: "Threads — FIRST Mascot Network" },
      {
        name: "description",
        content:
          "Live discussion threads for FIRST robotics mascot builders, handlers and mentors. Trade patterns, materials and event tips with teams across the network.",
      },
    ],
  }),
  component: ThreadsPage,
});

function ThreadsPage() {
  const { isAuthenticated, user, navigateToLogin } = useAuth();
  const [threads, setThreads] = useState([]);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState("All");
  const [composing, setComposing] = useState(false);

  const load = useCallback(async () => {
    const page = await base44.entities.Thread.filter(
      category === "All" ? {} : { category },
      { sort: "-updated_date", limit: 50 }
    );
    setThreads(page.items);
    setLoading(false);
  }, [category]);

  useEffect(() => {
    setLoading(true);
    load();
  }, [load]);

  useEffect(() => {
    const unsubscribe = base44.entities.Thread.subscribe(() => {
      load();
    });
    return unsubscribe;
  }, [load]);

  return (
    <div className="mx-auto max-w-[1100px] px-4 py-12 sm:px-8 lg:py-16">
      <div className="flex flex-col gap-6 border-b border-border pb-8 md:flex-row md:items-end md:justify-between">
        <div>
          <span className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.24em] text-primary">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
            </span>
            Live · Pit chatter
          </span>
          <h1 className="mt-3 font-heading text-4xl font-extrabold uppercase leading-[0.92] tracking-[-0.035em] sm:text-6xl">
            Threads
          </h1>
          <p className="mt-3 max-w-xl text-base leading-relaxed text-muted-foreground">
            Ask the network. Whether it's foam, fans, or finding someone to wear the suit — the
            people who've done it are here.
          </p>
        </div>
        <Button
          size="lg"
          className="shrink-0 font-heading uppercase tracking-[0.1em]"
          onClick={() => (isAuthenticated ? setComposing(true) : navigateToLogin())}
        >
          <Plus className="mr-2 h-4 w-4" /> New thread
        </Button>
      </div>

      <div className="mt-6 flex flex-wrap gap-2">
        {["All", ...CATEGORIES].map((option) => (
          <button
            key={option}
            type="button"
            onClick={() => setCategory(option)}
            className={
              "rounded-full border px-4 py-1.5 font-heading text-[11px] font-bold uppercase tracking-[0.12em] transition-colors " +
              (category === option
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border bg-card text-muted-foreground hover:text-foreground")
            }
          >
            {option}
          </button>
        ))}
      </div>

      <div className="mt-8 space-y-3">
        {loading ? (
          [0, 1, 2, 3].map((i) => <div key={i} className="h-32 animate-pulse rounded-lg bg-muted" />)
        ) : threads.length === 0 ? (
          <div className="rounded-lg border border-dashed border-border bg-card px-6 py-16 text-center">
            <Radio className="mx-auto h-6 w-6 text-primary" />
            <h2 className="mt-4 font-heading text-xl font-bold uppercase tracking-[0.02em]">
              Nothing in this channel yet
            </h2>
            <p className="mx-auto mt-2 max-w-sm text-sm text-muted-foreground">
              {isAuthenticated
                ? "Start the first thread and give the network something to answer."
                : "Sign in to start the first thread in this category."}
            </p>
          </div>
        ) : (
          threads.map((thread) => <ThreadListItem key={thread.id} thread={thread} />)
        )}
      </div>

      <NewThreadDialog
        open={composing}
        onOpenChange={setComposing}
        onCreated={load}
        authorName={user?.full_name || user?.email}
      />
    </div>
  );
}
