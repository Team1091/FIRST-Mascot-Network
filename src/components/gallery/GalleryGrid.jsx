import { Image } from "@/components/ui/image";

export default function GalleryGrid({ photos, onSelect }) {
  return (
    <div className="columns-1 gap-5 sm:columns-2 lg:columns-3 [&>*]:mb-5">
      {photos.map((photo) => (
        <button
          key={photo.id}
          type="button"
          onClick={() => onSelect(photo)}
          className="group relative block w-full break-inside-avoid overflow-hidden rounded-lg border border-border bg-card text-left transition-shadow hover:shadow-lg"
        >
          <div className="aspect-[4/5] w-full overflow-hidden bg-muted">
            <Image
              src={photo.image_url}
              alt={photo.title}
              className="h-full w-full"
              fittingType="fill"
            />
          </div>
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-foreground/85 via-foreground/40 to-transparent p-4 pt-10">
            <p className="font-heading text-sm font-bold uppercase tracking-[0.08em] text-background">
              {photo.title}
            </p>
            <p className="mt-0.5 text-xs text-background/75">
              {[photo.team_name, photo.program].filter(Boolean).join(" · ")}
            </p>
          </div>
          {photo.program && (
            <span className="absolute left-3 top-3 rounded-full bg-accent px-2.5 py-1 font-heading text-[10px] font-extrabold uppercase tracking-[0.12em] text-accent-foreground">
              {photo.program}
            </span>
          )}
        </button>
      ))}
    </div>
  );
}
