import { Link } from "@tanstack/react-router";
import { MessagesSquare } from "lucide-react";
import { timeAgo, initials } from "@/lib/format";

export default function ThreadListItem({ thread }) {
  return (
    <Link
      to="/threads/$threadId"
      params={{ threadId: thread.id }}
      className="group block rounded-lg border border-border bg-card p-5 transition-colors hover:border-primary/40 hover:bg-secondary/60 sm:p-6"
    >
      <div className="flex items-start gap-4">
        <span className="hidden h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary/10 font-heading text-sm font-extrabold text-primary sm:flex">
          {initials(thread.author_name)}
        </span>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-secondary px-2.5 py-0.5 font-heading text-[10px] font-bold uppercase tracking-[0.12em] text-muted-foreground">
              {thread.category}
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
              {timeAgo(thread.updated_date || thread.created_date)}
            </span>
          </div>

          <h3 className="mt-2 font-heading text-lg font-bold leading-snug tracking-[-0.01em] text-foreground group-hover:text-primary">
            {thread.title}
          </h3>
          <p className="mt-1 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
            {thread.body}
          </p>

          <div className="mt-3 flex items-center gap-3 text-xs text-muted-foreground">
            <span className="font-medium text-foreground">
              {thread.author_name || "A member"}
              {thread.team ? ` · ${thread.team}` : ""}
            </span>
            <span className="flex items-center gap-1">
              <MessagesSquare className="h-3.5 w-3.5" />
              {thread.reply_count || 0}
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
