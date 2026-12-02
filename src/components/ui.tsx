import Link from "next/link";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "ghost" | "danger" | "outline";
const variants: Record<Variant, string> = {
  primary:
    "bg-accent text-white shadow-[0_8px_30px_-8px_rgb(255_61_129/0.6)] hover:brightness-110 active:brightness-95",
  secondary: "bg-surface-3 text-text hover:bg-[#262634]",
  ghost: "text-muted hover:text-text hover:bg-white/5",
  danger: "bg-danger/15 text-danger hover:bg-danger/25",
  outline: "border border-line-strong text-text hover:bg-white/5",
};
const sizes = {
  sm: "h-9 px-3.5 text-[13px] gap-1.5",
  md: "h-11 px-5 text-sm gap-2",
  lg: "h-12 px-6 text-[15px] gap-2",
};

export function buttonClass(variant: Variant = "primary", size: keyof typeof sizes = "md", extra?: string) {
  return cn(
    "inline-flex items-center justify-center rounded-full font-semibold transition-all duration-200 disabled:opacity-50 disabled:pointer-events-none whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
    variants[variant],
    sizes[size],
    extra,
  );
}

export function ButtonLink({
  href, variant = "primary", size = "md", className, children, external,
}: {
  href: string; variant?: Variant; size?: keyof typeof sizes; className?: string; children: React.ReactNode; external?: boolean;
}) {
  if (external)
    return (
      <a href={href} target="_blank" rel="noopener noreferrer nofollow" className={buttonClass(variant, size, className)}>
        {children}
      </a>
    );
  return (
    <Link href={href} className={buttonClass(variant, size, className)}>
      {children}
    </Link>
  );
}

export function Badge({ children, tone = "default", className }: { children: React.ReactNode; tone?: "default" | "accent" | "warn" | "ok" | "danger" | "demo"; className?: string }) {
  const tones = {
    default: "bg-white/8 text-text/90 border-white/10",
    accent: "bg-accent-soft text-accent border-accent/25",
    warn: "bg-warn/12 text-warn border-warn/25",
    ok: "bg-ok/12 text-ok border-ok/25",
    danger: "bg-danger/12 text-danger border-danger/25",
    demo: "bg-black/55 text-white/80 border-white/15 backdrop-blur-md",
  } as const;
  return (
    <span className={cn("inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold tracking-wide", tones[tone], className)}>
      {children}
    </span>
  );
}

export function AgeBadge({ age, className }: { age: number; className?: string }) {
  return (
    <span
      title={`Acceso solo para mayores de ${age} años`}
      className={cn(
        "inline-flex items-center rounded-md px-1.5 py-0.5 text-[11px] font-bold tracking-wide border",
        age >= 18 ? "bg-black/60 text-white border-white/20 backdrop-blur-md" : "bg-ok/15 text-ok border-ok/30 backdrop-blur-md",
        className,
      )}
    >
      +{age}
    </span>
  );
}

export function DemoBadge({ className }: { className?: string }) {
  return (
    <Badge tone="demo" className={className}>
      <span title="Datos ficticios de demostración">DEMO</span>
    </Badge>
  );
}

export function SectionHeader({ title, subtitle, href, linkLabel = "Ver todo" }: { title: string; subtitle?: string; href?: string; linkLabel?: string }) {
  return (
    <div className="mb-4 flex items-end justify-between gap-4">
      <div>
        <h2 className="font-display text-lg font-semibold tracking-tight sm:text-xl">{title}</h2>
        {subtitle && <p className="mt-1 text-sm text-muted">{subtitle}</p>}
      </div>
      {href && (
        <Link href={href} className="shrink-0 text-sm font-medium text-muted transition hover:text-text">
          {linkLabel} →
        </Link>
      )}
    </div>
  );
}

export function EmptyState({ title, text, action }: { title: string; text?: string; action?: React.ReactNode }) {
  return (
    <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-line-strong px-6 py-14 text-center">
      <div className="mb-4 h-12 w-12 rounded-full bg-gradient-to-br from-accent/40 to-violet/40 blur-[1px]" />
      <h3 className="font-display text-base font-semibold">{title}</h3>
      {text && <p className="mt-2 max-w-sm text-sm text-muted">{text}</p>}
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}

export function Avatar({ name, url, size = 40, className }: { name: string; url?: string | null; size?: number; className?: string }) {
  const initials = name
    .replace(/\(.*?\)/g, "")
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase())
    .join("");
  let h = 0;
  for (const ch of name) h = (h * 31 + ch.charCodeAt(0)) % 360;
  if (url)
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={url} alt="" width={size} height={size} className={cn("shrink-0 rounded-full object-cover", className)} style={{ width: size, height: size }} />;
  return (
    <span
      aria-hidden
      className={cn("inline-flex shrink-0 items-center justify-center rounded-full font-display font-semibold text-white", className)}
      style={{
        width: size,
        height: size,
        fontSize: size * 0.36,
        background: `linear-gradient(135deg, hsl(${h} 80% 55%), hsl(${(h + 60) % 360} 70% 35%))`,
      }}
    >
      {initials || "?"}
    </span>
  );
}

export function Card({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={cn("rounded-3xl border border-line bg-surface p-5 sm:p-6", className)}>{children}</div>;
}

export function PageTitle({ title, subtitle, children }: { title: string; subtitle?: string; children?: React.ReactNode }) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-4 sm:mb-8">
      <div>
        <h1 className="font-display text-2xl font-semibold tracking-tight sm:text-3xl">{title}</h1>
        {subtitle && <p className="mt-2 text-sm text-muted sm:text-base">{subtitle}</p>}
      </div>
      {children}
    </div>
  );
}
