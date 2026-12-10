import { Image } from "@/components/ui/image";

export const FIRST_LOGO_URL =
  "https://base44.app/api/apps/6b11932dcb260e94a732253d/files/mp/public/6b11932dcb260e94a732253d/eb522e6a211a04433f441fffda5dfa4b_first-robotics-logo.png";

export default function MascotLogoBadge({ className = "" }) {
  return (
    <span
      className={`pointer-events-none absolute right-2 top-2 z-10 flex h-8 w-12 items-center justify-center rounded-sm bg-background/95 p-1 shadow-sm ${className}`}
    >
      <Image src={FIRST_LOGO_URL} alt="FIRST" className="h-full w-full" fittingType="fit" />
    </span>
  );
}
