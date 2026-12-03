import { useState } from "react";
import { base44 } from "@/api/base44Client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export const CATEGORIES = [
  "Build & Materials",
  "Performance & Handling",
  "Events & Judging",
  "Intros & Teams",
];

const empty = { title: "", body: "", category: "Build & Materials", team: "" };

export default function NewThreadDialog({ open, onOpenChange, onCreated, authorName }) {
  const [form, setForm] = useState(empty);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const set = (key, value) => setForm((prev) => ({ ...prev, [key]: value }));

  async function submit(e) {
    e.preventDefault();
    if (!form.title.trim() || !form.body.trim()) {
      return setError("Add a title and a message so people can jump in.");
    }
    setSaving(true);
    setError("");
    try {
      await base44.entities.Thread.create({
        ...form,
        title: form.title.trim(),
        body: form.body.trim(),
        author_name: authorName || "A member",
        reply_count: 0,
      });
      setForm(empty);
      onCreated();
      onOpenChange(false);
    } catch (err) {
      setError(err?.message || "We couldn't post that thread. Try again.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle className="font-heading text-xl font-extrabold uppercase tracking-[-0.02em]">
            Start a thread
          </DialogTitle>
          <DialogDescription>
            Ask the network a question, share a build, or introduce your team.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={submit} className="space-y-4">
          <div>
            <Label htmlFor="thread-title">Title</Label>
            <Input
              id="thread-title"
              value={form.title}
              onChange={(e) => set("title", e.target.value)}
              placeholder="Best foam for a mascot head that survives a full event?"
              className="mt-1.5"
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <Label>Category</Label>
              <Select value={form.category} onValueChange={(v) => set("category", v)}>
                <SelectTrigger className="mt-1.5">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {CATEGORIES.map((category) => (
                    <SelectItem key={category} value={category}>
                      {category}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="thread-team">Team (optional)</Label>
              <Input
                id="thread-team"
                value={form.team}
                onChange={(e) => set("team", e.target.value)}
                placeholder="Team 1678"
                className="mt-1.5"
              />
            </div>
          </div>

          <div>
            <Label htmlFor="thread-body">Message</Label>
            <Textarea
              id="thread-body"
              value={form.body}
              onChange={(e) => set("body", e.target.value)}
              placeholder="Give the details — what you tried, what worked, what you're stuck on."
              className="mt-1.5"
              rows={5}
            />
          </div>

          {error && <p className="text-sm font-medium text-destructive">{error}</p>}

          <Button type="submit" className="w-full font-heading uppercase tracking-[0.1em]" disabled={saving}>
            {saving ? "Posting…" : "Post thread"}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
