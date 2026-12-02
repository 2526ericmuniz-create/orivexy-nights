import { cn } from "@/lib/utils";
import { photoUrl } from "@/lib/data";

/**
 * Imagen de evento o discoteca. Usa una foto ilustrativa (CC0) y, si no hay, un bloque de color plano.
 */
export function Cover({
  photo, hue = 0, className, alt = "", children, priority,
}: {
  photo?: string | null; hue?: number; className?: string; alt?: string; children?: React.ReactNode; priority?: boolean; seed?: string; pattern?: string;
}) {
  return (
    <div className={cn("relative isolate overflow-hidden bg-surface-2", className)}>
      {photo ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={photoUrl(photo)}
          alt={alt}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        />
      ) : (
        <div aria-hidden className="absolute inset-0" style={{ background: `hsl(${hue} 35% 16%)` }} />
      )}
      {children}
    </div>
  );
}

export function ClubLogo({ name, size = 48, className }: { name: string; hue?: number; size?: number; className?: string; url?: string | null }) {
  const letter = name.replace(/demo/i, "").trim()[0]?.toUpperCase() ?? "O";
  return (
    <span
      aria-hidden
      className={cn("inline-flex shrink-0 items-center justify-center rounded-sm bg-text font-display text-black", className)}
      style={{ width: size, height: size, fontSize: size * 0.55 }}
    >
      {letter}
    </span>
  );
}
