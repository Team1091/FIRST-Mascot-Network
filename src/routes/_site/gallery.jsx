import { useCallback, useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Plus } from "lucide-react";
import { base44 } from "@/api/base44Client";
import { useAuth } from "@/lib/AuthContext";
import { Button } from "@/components/ui/button";
import GalleryGrid from "@/components/gallery/GalleryGrid";
import PhotoLightbox from "@/components/gallery/PhotoLightbox";
import AddPhotoDialog from "@/components/gallery/AddPhotoDialog";

export const Route = createFileRoute("/_site/gallery")({
  head: () => ({
    meta: [
      { title: "Mascot Gallery — FIRST Mascot Network" },
      {
        name: "description",
        content:
          "Browse the character vault: FIRST robotics mascots from FRC, FTC and FLL teams, posted by the teams and mentors who built them.",
      },
    ],
  }),
  component: GalleryPage,
});

const programs = ["All", "FRC", "FTC", "FLL"];

function GalleryPage() {
  const { isAuthenticated, user, navigateToLogin } = useAuth();
  const [photos, setPhotos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [program, setProgram] = useState("All");
  const [active, setActive] = useState(null);
  const [adding, setAdding] = useState(false);

  const load = useCallback(async () => {
    const page = await base44.entities.MascotPhoto.filter(
      program === "All" ? {} : { program },
      { sort: "-created_date", limit: 100 }
    );
    setPhotos(page.items);
    setLoading(false);
  }, [program]);

  useEffect(() => {
    setLoading(true);
    load();
  }, [load]);

  return (
    <div className="mx-auto max-w-[1400px] px-4 py-12 sm:px-8 lg:py-16">
      <div className="flex flex-col gap-6 border-b border-border pb-8 md:flex-row md:items-end md:justify-between">
        <div>
          <span className="font-mono text-[11px] uppercase tracking-[0.24em] text-primary">
            The character vault
          </span>
          <h1 className="mt-3 font-heading text-4xl font-extrabold uppercase leading-[0.92] tracking-[-0.035em] sm:text-6xl">
            Mascot gallery
          </h1>
          <p className="mt-3 max-w-xl text-base leading-relaxed text-muted-foreground">
            Every character here was built by a team. Tap any photo to see the full shot and the
            story behind it.
          </p>
        </div>
        <Button
          size="lg"
          className="shrink-0 font-heading uppercase tracking-[0.1em]"
          onClick={() => (isAuthenticated ? setAdding(true) : navigateToLogin())}
        >
          <Plus className="mr-2 h-4 w-4" /> Post your mascot
        </Button>
      </div>

      <div className="mt-6 flex flex-wrap gap-2">
        {programs.map((option) => (
          <button
            key={option}
            type="button"
            onClick={() => setProgram(option)}
            className={
              "rounded-full border px-4 py-1.5 font-heading text-[11px] font-bold uppercase tracking-[0.12em] transition-colors " +
              (program === option
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border bg-card text-muted-foreground hover:text-foreground")
            }
          >
            {option}
          </button>
        ))}
      </div>

      <div className="mt-8">
        {loading ? (
          <div className="columns-1 gap-5 sm:columns-2 lg:columns-3 [&>*]:mb-5">
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <div
                key={i}
                className="h-64 w-full animate-pulse break-inside-avoid rounded-lg bg-muted"
                style={{ height: 220 + (i % 3) * 60 }}
              />
            ))}
          </div>
        ) : photos.length === 0 ? (
          <div className="rounded-lg border border-dashed border-border bg-card px-6 py-16 text-center">
            <h2 className="font-heading text-xl font-bold uppercase tracking-[0.02em]">
              No mascots here yet
            </h2>
            <p className="mx-auto mt-2 max-w-sm text-sm text-muted-foreground">
              Be the first to put your character in the vault — it takes about a minute.
            </p>
          </div>
        ) : (
          <GalleryGrid photos={photos} onSelect={setActive} />
        )}
      </div>

      <PhotoLightbox photo={active} onClose={() => setActive(null)} />
      <AddPhotoDialog
        open={adding}
        onOpenChange={setAdding}
        onCreated={load}
        authorName={user?.full_name || user?.email}
      />
    </div>
  );
}
