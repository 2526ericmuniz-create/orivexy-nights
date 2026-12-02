import Link from "next/link";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "ghost" | "danger" | "outline";
const variants: Record<Variant, string> = {
  primary: "bg-accent text-black hover:bg-[#e6ff7a] active:bg-[#c8ee2a]",
  secondary: "bg-surface-3 text-text hover:bg-[#2e2e2e]",
  ghost: "text-muted hover:text-text hover:bg-white/5",
  danger: "bg-danger/15 text-danger hover:bg-danger/25",
  outline: "border border-line-strong text-text hover:border-text",
};
const sizes = {
  sm: "h-9 px-3.5 text-[12px] gap-1.5",
  md: "h-11 px-5 text-[13px] gap-2",
  lg: "h-12 px-6 text-[14px] gap-2",
};

export function buttonClass(variant: Variant = "primary", size: keyof typeof sizes = "md", extra?: string) {
  return cn(
    "inline-flex items-center justify-center rounded-sm font-semibold uppercase tracking-wide transition-colors duration-150 disabled:opacity-50 disabled:pointer-events-none whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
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
    default: "border-line-strong text-text/90",
    accent: "border-accent text-accent",
    warn: "border-warn/50 text-warn",
    ok: "border-ok/50 text-ok",
    danger: "border-danger/50 text-danger",
    demo: "border-white/30 bg-black/70 text-white/85",
  } as const;
  return (
    <span className={cn("inline-flex items-center gap-1 rounded-sm border px-1.5 py-0.5 font-mono text-[10.5px] uppercase tracking-wider", tones[tone], className)}>
      {children}
    </span>
  );
}

export function AgeBadge({ age, className }: { age: number; className?: string }) {
  return (
    <span
      title={`Acceso solo para mayores de ${age} años`}
      className={cn(
        "inline-flex items-center rounded-sm px-1.5 py-0.5 font-mono text-[11px] font-medium",
        age >= 18 ? "bg-black/80 text-white ring-1 ring-white/25" : "bg-ok text-black",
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
      <span title="Datos ficticios de demostración">Demo</span>
    </Badge>
  );
}

export function SectionHeader({ title, subtitle, href, linkLabel = "Ver todo" }: { title: string; subtitle?: string; href?: string; linkLabel?: string }) {
  return (
    <div className="mb-5 flex items-end justify-between gap-4 border-t border-line pt-4">
      <div>
        <h2 className="font-display text-2xl sm:text-3xl">{title}</h2>
        {subtitle && <p className="mt-1.5 text-sm text-muted">{subtitle}</p>}
      </div>
      {href && (
        <Link href={href} className="shrink-0 font-mono text-xs uppercase tracking-wider text-muted transition hover:text-accent">
          {linkLabel} →
        </Link>
      )}
    </div>
  );
}

export function EmptyState({ title, text, action }: { title: string; text?: string; action?: React.ReactNode }) {
  return (
    <div className="border border-dashed border-line-strong px-6 py-12 text-center">
      <h3 className="font-display text-xl">{title}</h3>
      {text && <p className="mx-auto mt-2 max-w-sm text-sm text-muted">{text}</p>}
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}

export function Avatar({ name, size = 40, className }: { name: string; url?: string | null; size?: number; className?: string }) {
  const initials = name
    .replace(/\(.*?\)/g, "")
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase())
    .join("");
  return (
    <span
      aria-hidden
      className={cn("inline-flex shrink-0 items-center justify-center rounded-full bg-surface-3 font-mono font-medium text-text ring-1 ring-line-strong", className)}
      style={{ width: size, height: size, fontSize: size * 0.36 }}
    >
      {initials || "?"}
    </span>
  );
}

export function PageTitle({ title, subtitle, children }: { title: string; subtitle?: string; children?: React.ReactNode }) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-4 sm:mb-8">
      <div>
        <h1 className="font-display text-4xl sm:text-5xl">{title}</h1>
        {subtitle && <p className="mt-2 text-sm text-muted sm:text-base">{subtitle}</p>}
      </div>
      {children}
    </div>
  );
}
