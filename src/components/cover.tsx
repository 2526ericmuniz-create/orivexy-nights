import { cn } from "@/lib/utils";

/**
 * Portada visual. Si hay imagen subida se muestra; si no, se genera una composición abstracta
 * a partir del tono (hue) y una semilla, para no usar fotografías de locales reales.
 */
export function Cover({
  url, hue, seed, className, alt = "", children, priority,
}: {
  url?: string | null; hue: number; seed: string; className?: string; alt?: string; children?: React.ReactNode; priority?: boolean;
}) {
  let s = 0;
  for (const ch of seed) s = (s * 33 + ch.charCodeAt(0)) >>> 0;
  const r = (n: number) => ((s >>> n) % 100) / 100;
  const h2 = (hue + 40 + Math.round(r(3) * 60)) % 360;
  const h3 = (hue + 200) % 360;
  return (
    <div className={cn("grain relative isolate overflow-hidden bg-surface-2", className)}>
      {url ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={url} alt={alt} loading={priority ? "eager" : "lazy"} className="absolute inset-0 h-full w-full object-cover" />
      ) : (
        <div
          aria-hidden
          className="absolute inset-0"
          style={{
            background: [
              `radial-gradient(60% 70% at ${20 + r(1) * 60}% ${15 + r(2) * 40}%, hsl(${hue} 95% 60% / 0.95), transparent 70%)`,
              `radial-gradient(50% 60% at ${60 + r(4) * 35}% ${55 + r(5) * 40}%, hsl(${h2} 90% 55% / 0.85), transparent 70%)`,
              `radial-gradient(40% 40% at ${r(6) * 40}% ${70 + r(7) * 30}%, hsl(${h3} 80% 50% / 0.55), transparent 70%)`,
              `linear-gradient(160deg, hsl(${hue} 60% 12%), #07070b)`,
            ].join(","),
          }}
        >
          <svg className="absolute inset-0 h-full w-full opacity-30 mix-blend-overlay" viewBox="0 0 400 300" preserveAspectRatio="none">
            {Array.from({ length: 7 }).map((_, i) => (
              <path
                key={i}
                d={`M0 ${80 + i * 28 + r(i) * 20} Q 200 ${20 + i * 40 * r(i + 2)}, 400 ${60 + i * 30}`}
                fill="none"
                stroke="white"
                strokeWidth={0.6}
              />
            ))}
          </svg>
        </div>
      )}
      {children}
    </div>
  );
}

export function ClubLogo({ name, url, hue, size = 48, className }: { name: string; url?: string | null; hue: number; size?: number; className?: string }) {
  const letter = name.replace(/demo/i, "").trim()[0]?.toUpperCase() ?? "O";
  if (url)
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={url} alt={`Logo de ${name}`} className={cn("shrink-0 rounded-2xl object-cover", className)} style={{ width: size, height: size }} />;
  return (
    <span
      aria-hidden
      className={cn("inline-flex shrink-0 items-center justify-center rounded-2xl border border-white/15 font-display font-bold text-white", className)}
      style={{
        width: size,
        height: size,
        fontSize: size * 0.42,
        background: `conic-gradient(from 210deg, hsl(${hue} 90% 55%), hsl(${(hue + 70) % 360} 85% 45%), hsl(${hue} 90% 55%))`,
      }}
    >
      {letter}
    </span>
  );
}
