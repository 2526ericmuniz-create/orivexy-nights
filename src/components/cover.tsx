import { cn } from "@/lib/utils";

/**
 * Portada generativa (sin fotos de locales reales).
 * Fondo de color según el tono y un motivo gráfico distinto para cada estilo musical.
 */
export function Cover({
  hue, seed, pattern, className, alt = "", children,
}: {
  hue: number; seed: string; pattern?: string; className?: string; alt?: string; children?: React.ReactNode; priority?: boolean; url?: string | null;
}) {
  let s = 0;
  for (const ch of seed) s = (s * 33 + ch.charCodeAt(0)) >>> 0;
  const r = (n: number) => ((s >>> n) % 100) / 100;
  const h2 = (hue + 40 + Math.round(r(3) * 60)) % 360;
  const h3 = (hue + 200) % 360;
  return (
    <div className={cn("grain relative isolate overflow-hidden bg-surface-2", className)} role={alt ? "img" : undefined} aria-label={alt || undefined}>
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
      />
      <Pattern kind={pattern} r={r} />
      {children}
    </div>
  );
}

function Pattern({ kind, r }: { kind?: string; r: (n: number) => number }) {
  const common = "absolute inset-0 h-full w-full mix-blend-overlay transition-transform duration-[1.2s] ease-out group-hover:scale-105";
  const cx = 250 + r(8) * 120;
  const cy = 80 + r(9) * 120;
  switch (kind) {
    case "techno": // anillos concéntricos
      return (
        <svg aria-hidden className={cn(common, "opacity-45")} viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice">
          {Array.from({ length: 14 }).map((_, i) => (
            <circle key={i} cx={cx} cy={cy} r={12 + i * 18} fill="none" stroke="white" strokeWidth={i % 3 === 0 ? 1.4 : 0.6} />
          ))}
        </svg>
      );
    case "electronica": // forma de onda
      return (
        <svg aria-hidden className={cn(common, "opacity-50")} viewBox="0 0 400 300" preserveAspectRatio="none">
          {Array.from({ length: 48 }).map((_, i) => {
            const h = 20 + Math.abs(Math.sin(i * 0.55 + r(i % 9) * 6)) * 120;
            return <rect key={i} x={i * 8.4} y={150 - h / 2} width={3.4} height={h} rx={1.7} fill="white" />;
          })}
        </svg>
      );
    case "reggaeton":
    case "latino": // rayos de sol
      return (
        <svg aria-hidden className={cn(common, "opacity-35")} viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice">
          {Array.from({ length: 36 }).map((_, i) => {
            const a = (i / 36) * Math.PI * 2;
            return <line key={i} x1={cx} y1={cy} x2={cx + Math.cos(a) * 520} y2={cy + Math.sin(a) * 520} stroke="white" strokeWidth={i % 2 ? 0.5 : 2.2} />;
          })}
        </svg>
      );
    case "hip-hop": // semitono
      return (
        <svg aria-hidden className={cn(common, "opacity-45")} viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice">
          {Array.from({ length: 20 }).flatMap((_, y) =>
            Array.from({ length: 26 }).map((_, x) => {
              const d = Math.hypot(x * 16 - cx, y * 16 - cy);
              const rad = Math.max(0.4, 6 - d / 45);
              return <circle key={`${x}-${y}`} cx={x * 16} cy={y * 16} r={rad} fill="white" />;
            }),
          )}
        </svg>
      );
    case "indie": // sol y horizonte
      return (
        <svg aria-hidden className={cn(common, "opacity-45")} viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice">
          <circle cx={200} cy={190} r={90} fill="none" stroke="white" strokeWidth={2} />
          {Array.from({ length: 9 }).map((_, i) => (
            <line key={i} x1={0} x2={400} y1={190 + i * 12} y2={190 + i * 12} stroke="white" strokeWidth={1 + i * 0.35} />
          ))}
        </svg>
      );
    case "comercial": // confeti
      return (
        <svg aria-hidden className={cn(common, "opacity-55")} viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice">
          {Array.from({ length: 60 }).map((_, i) => (
            <rect
              key={i}
              x={(i * 67 + r(i % 7) * 50) % 400}
              y={(i * 41 + r((i + 3) % 9) * 40) % 300}
              width={4}
              height={10}
              rx={1}
              fill="white"
              transform={`rotate(${(i * 37) % 180} ${(i * 67) % 400} ${(i * 41) % 300})`}
            />
          ))}
        </svg>
      );
    default: // house: ondas suaves
      return (
        <svg aria-hidden className={cn(common, "opacity-35")} viewBox="0 0 400 300" preserveAspectRatio="none">
          {Array.from({ length: 10 }).map((_, i) => (
            <path key={i} d={`M0 ${60 + i * 22} Q 100 ${20 + i * 22 + r(i) * 40}, 200 ${60 + i * 22} T 400 ${60 + i * 22}`} fill="none" stroke="white" strokeWidth={1} />
          ))}
        </svg>
      );
  }
}

export function ClubLogo({ name, hue, size = 48, className }: { name: string; hue: number; size?: number; className?: string; url?: string | null }) {
  const letter = name.replace(/demo/i, "").trim()[0]?.toUpperCase() ?? "O";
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
