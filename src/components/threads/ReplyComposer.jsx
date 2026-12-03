import { useState } from "react";
import { base44 } from "@/api/base44Client";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

export default function ReplyComposer({ threadId, authorName, onReplied }) {
  const [body, setBody] = useState("");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  async function submit(e) {
    e.preventDefault();
    if (!body.trim()) return;
    setSaving(true);
    setError("");
    try {
      await base44.entities.Reply.create({
        thread_id: threadId,
        body: body.trim(),
        author_name: authorName || "A member",
      });
      setBody("");
      onReplied();
    } catch (err) {
      setError(err?.message || "Your reply didn't post. Try again.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={submit} className="rounded-lg border border-border bg-card p-4 sm:p-5">
      <Textarea
        value={body}
        onChange={(e) => setBody(e.target.value)}
        placeholder="Add to the conversation…"
        rows={3}
        className="resize-none border-0 bg-transparent px-0 shadow-none focus-visible:ring-0"
      />
      <div className="mt-2 flex items-center justify-between gap-3 border-t border-border pt-3">
        <span className="text-xs text-muted-foreground">Posting as {authorName}</span>
        <Button type="submit" size="sm" disabled={saving || !body.trim()} className="font-heading uppercase tracking-[0.1em]">
          {saving ? "Posting…" : "Reply"}
        </Button>
      </div>
      {error && <p className="mt-2 text-sm font-medium text-destructive">{error}</p>}
    </form>
  );
}
