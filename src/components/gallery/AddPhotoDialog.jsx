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

const empty = { title: "", team_name: "", program: "FRC", caption: "" };

export default function AddPhotoDialog({ open, onOpenChange, onCreated, authorName }) {
  const [form, setForm] = useState(empty);
  const [file, setFile] = useState(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const set = (key, value) => setForm((prev) => ({ ...prev, [key]: value }));

  async function submit(e) {
    e.preventDefault();
    if (!file) return setError("Choose a photo of your mascot first.");
    if (!form.title.trim()) return setError("Give your mascot a name.");

    setSaving(true);
    setError("");
    try {
      const { file_url } = await base44.integrations.Core.UploadPublicFile({ file });
      await base44.entities.MascotPhoto.create({
        ...form,
        title: form.title.trim(),
        image_url: file_url,
        credit_name: authorName || "",
      });
      setForm(empty);
      setFile(null);
      onCreated();
      onOpenChange(false);
    } catch (err) {
      setError(err?.message || "We couldn't save that photo. Try again.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle className="font-heading text-xl font-extrabold uppercase tracking-[-0.02em]">
            Post your mascot
          </DialogTitle>
          <DialogDescription>
            Add a photo and a little about the build. Photos are stored publicly — anyone with the
            link can open them.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={submit} className="space-y-4">
          <div>
            <Label htmlFor="photo">Photo</Label>
            <Input
              id="photo"
              type="file"
              accept="image/*"
              className="mt-1.5 cursor-pointer"
              onChange={(e) => setFile(e.target.files?.[0] || null)}
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <Label htmlFor="title">Mascot name</Label>
              <Input
                id="title"
                value={form.title}
                onChange={(e) => set("title", e.target.value)}
                placeholder="Bolt the Gearhead"
                className="mt-1.5"
              />
            </div>
            <div>
              <Label htmlFor="team">Team</Label>
              <Input
                id="team"
                value={form.team_name}
                onChange={(e) => set("team_name", e.target.value)}
                placeholder="Team 254 · The Cheesy Poofs"
                className="mt-1.5"
              />
            </div>
          </div>

          <div>
            <Label>Program</Label>
            <Select value={form.program} onValueChange={(v) => set("program", v)}>
              <SelectTrigger className="mt-1.5">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="FRC">FRC</SelectItem>
                <SelectItem value="FTC">FTC</SelectItem>
                <SelectItem value="FLL">FLL</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label htmlFor="caption">Caption</Label>
            <Textarea
              id="caption"
              value={form.caption}
              onChange={(e) => set("caption", e.target.value)}
              placeholder="How you built it, what it's made of, where it debuted…"
              className="mt-1.5"
              rows={3}
            />
          </div>

          {error && <p className="text-sm font-medium text-destructive">{error}</p>}

          <Button type="submit" className="w-full font-heading uppercase tracking-[0.1em]" disabled={saving}>
            {saving ? "Posting…" : "Add to the gallery"}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
