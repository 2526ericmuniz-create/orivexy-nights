import { cn } from "@/lib/utils";
import { photoUrl } from "@/config/site";

/** Imagen de evento o discoteca: foto ilustrativa (CC0) o, si no hay, un bloque de color. */
export function Cover({
  photo, hue = 0, className, alt = "", children, priority,
}: {
  photo?: string | null; hue?: number; className?: string; alt?: string; children?: React.ReactNode; priority?: boolean;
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
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        />
      ) : (
        <div aria-hidden className="absolute inset-0" style={{ background: `hsl(${hue} 60% 88%)` }} />
      )}
      {children}
    </div>
  );
}
