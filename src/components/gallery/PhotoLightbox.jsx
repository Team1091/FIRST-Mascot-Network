import { Image } from "@/components/ui/image";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";

export default function PhotoLightbox({ photo, onClose }) {
  return (
    <Dialog open={!!photo} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-4xl overflow-hidden p-0">
        {photo && (
          <>
            <div className="flex h-[55vh] w-full items-center justify-center bg-foreground p-3">
              <Image
                src={photo.image_url}
                alt={photo.title}
                className="h-full w-full"
                fittingType="fit"
              />
            </div>
            <div className="p-6">
              <DialogHeader>
                <DialogTitle className="font-heading text-2xl font-extrabold uppercase tracking-[-0.02em]">
                  {photo.title}
                </DialogTitle>
                <DialogDescription className="text-sm text-muted-foreground">
                  {[photo.team_name, photo.program].filter(Boolean).join(" · ")}
                  {photo.credit_name ? ` · posted by ${photo.credit_name}` : ""}
                </DialogDescription>
              </DialogHeader>
              {photo.caption && (
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{photo.caption}</p>
              )}
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
