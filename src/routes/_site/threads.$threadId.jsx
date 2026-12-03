import { useCallback, useEffect, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { base44 } from "@/api/base44Client";
import { useAuth } from "@/lib/AuthContext";
import { Button } from "@/components/ui/button";
import ReplyComposer from "@/components/threads/ReplyComposer";
import { timeAgo, initials } from "@/lib/format";

export const Route = createFileRoute("/_site/threads/$threadId")({
  component: ThreadDetailPage,
});

function ThreadDetailPage() {
  const { threadId } = Route.useParams();
  const { isAuthenticated, user, navigateToLogin } = useAuth();
  const [thread, setThread] = useState(null);
  const [replies, setReplies] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    const [record, replyPage] = await Promise.all([
      base44.entities.Thread.get(threadId),
      base44.entities.Reply.filter({ thread_id: threadId }, { sort: "created_date", limit: 200 }),
    ]);
    setThread(record);
    setReplies(replyPage.items);
    setLoading(false);
  }, [threadId]);

  useEffect(() => {
    load();
  }, [load]);

  useEffect(() => {
    const unsubscribe = base44.entities.Reply.subscribe((event) => {
      if (event.type === "create" && event.data?.thread_id === threadId) load();
    });
    return unsubscribe;
  }, [threadId, load]);

  const authorName = user?.full_name || user?.email;

  if (loading) {
    return (
      <div className="mx-auto max-w-[820px] px-4 py-12 sm:px-8">
        <div className="h-8 w-32 animate-pulse rounded bg-muted" />
        <div className="mt-6 h-64 animate-pulse rounded-lg bg-muted" />
      </div>
    );
  }

  if (!thread) {
    return (
      <div className="mx-auto max-w-[820px] px-4 py-20 text-center sm:px-8">
        <h1 className="font-heading text-2xl font-extrabold uppercase">Thread not found</h1>
        <p className="mt-2 text-sm text-muted-foreground">It may have been removed by its author.</p>
        <Button asChild className="mt-6">
          <Link to="/threads">Back to threads</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-[820px] px-4 py-10 sm:px-8 lg:py-14">
      <Link
        to="/threads"
        className="inline-flex items-center gap-1.5 font-heading text-[11px] font-bold uppercase tracking-[0.14em] text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeft className="h-3.5 w-3.5" /> All threads
      </Link>

      <article className="mt-5 rounded-lg border border-border bg-card p-6 sm:p-8">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-primary/10 px-2.5 py-0.5 font-heading text-[10px] font-bold uppercase tracking-[0.12em] text-primary">
            {thread.category}
          </span>
          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
            {timeAgo(thread.created_date)}
          </span>
        </div>

        <h1 className="mt-3 font-heading text-3xl font-extrabold leading-[1.05] tracking-[-0.03em] sm:text-4xl">
          {thread.title}
        </h1>

        <div className="mt-5 flex items-center gap-3 border-y border-border py-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/10 font-heading text-xs font-extrabold text-primary">
            {initials(thread.author_name)}
          </span>
          <div className="text-sm">
            <p className="font-semibold text-foreground">{thread.author_name || "A member"}</p>
            {thread.team && <p className="text-xs text-muted-foreground">{thread.team}</p>}
          </div>
        </div>

        <p className="mt-5 whitespace-pre-wrap text-base leading-relaxed text-foreground/90">
          {thread.body}
        </p>
      </article>

      <h2 className="mt-10 font-heading text-[11px] font-bold uppercase tracking-[0.18em] text-muted-foreground">
        {replies.length} {replies.length === 1 ? "reply" : "replies"}
      </h2>

      <div className="mt-4 space-y-3">
        {replies.map((reply) => (
          <div key={reply.id} className="rounded-lg border border-border bg-card p-5">
            <div className="flex items-center gap-2.5">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-secondary font-heading text-[10px] font-extrabold text-muted-foreground">
                {initials(reply.author_name)}
              </span>
              <span className="text-sm font-semibold text-foreground">
                {reply.author_name || "A member"}
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
                {timeAgo(reply.created_date)}
              </span>
            </div>
            <p className="mt-3 whitespace-pre-wrap text-sm leading-relaxed text-foreground/85">
              {reply.body}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-6">
        {isAuthenticated ? (
          <ReplyComposer threadId={thread.id} authorName={authorName} onReplied={load} />
        ) : (
          <div className="flex flex-col items-start gap-3 rounded-lg border border-dashed border-border bg-card p-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-muted-foreground">
              Sign in to reply and keep the conversation going.
            </p>
            <Button onClick={() => navigateToLogin()} className="font-heading uppercase tracking-[0.1em]">
              Sign in to reply
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
