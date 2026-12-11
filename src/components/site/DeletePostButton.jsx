import { useState } from "react";
import { Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

export default function DeletePostButton({ onConfirm, label = "Delete", description }) {
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState(null);

  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button
          variant="ghost"
          size="sm"
          className="font-heading text-[11px] font-bold uppercase tracking-[0.1em] text-muted-foreground hover:text-destructive"
        >
          <Trash2 className="h-3.5 w-3.5" /> {label}
        </Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle className="font-heading text-xl font-extrabold uppercase tracking-[-0.02em]">
            Delete this post?
          </AlertDialogTitle>
          <AlertDialogDescription>
            {description || "This can't be undone."}
          </AlertDialogDescription>
        </AlertDialogHeader>
        {error && <p className="text-sm text-destructive">{error}</p>}
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction
            disabled={deleting}
            onClick={async (event) => {
              event.preventDefault();
              setDeleting(true);
              setError(null);
              try {
                await onConfirm();
              } catch (err) {
                setError(err?.message || "Couldn't delete this post. Please try again.");
                setDeleting(false);
              }
            }}
          >
            {deleting ? "Deleting…" : "Delete"}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
