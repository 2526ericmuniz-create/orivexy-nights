import Link from "next/link";
import { cn } from "@/lib/utils";
import { ageLabel, ageTitle, isAdultOnly } from "@/domain/age";

type Variant = "primary" | "tropical" | "secondary" | "ghost" | "danger" | "outline";
const variants: Record<Variant, string> = {
  primary: "bg-accent text-on-accent hover:bg-accent-hover shadow-sm shadow-accent/25",
  tropical: "bg-tropical text-tropical-ink hover:bg-tropical-hover",
  secondary: "bg-accent-soft text-accent hover:bg-surface-3",
  ghost: "text-muted hover:text-text hover:bg-surface",
  danger: "bg-danger/10 text-danger hover:bg-danger/20",
  outline: "border border-line-strong bg-bg text-text hover:border-accent hover:text-accent",
};
const sizes = {
  sm: "h-9 px-3.5 text-[13px] gap-1.5",
  md: "h-11 px-5 text-[14px] gap-2",
  lg: "h-12 px-6 text-[15px] gap-2",
};

export function buttonClass(variant: Variant = "primary", size: keyof typeof sizes = "md", extra?: string) {
  return cn(
    "inline-flex items-center justify-center rounded-full font-semibold transition-colors duration-150 disabled:opacity-50 disabled:pointer-events-none whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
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
    default: "border-line-strong text-muted",
    accent: "border-accent/40 bg-accent-soft text-accent",
    warn: "border-warn/40 bg-warn/10 text-warn",
    ok: "border-tropical/50 bg-tropical-soft text-tropical-text",
    danger: "border-danger/40 bg-danger/10 text-danger",
    demo: "border-white/40 bg-black/55 text-white backdrop-blur-sm",
  } as const;
  return (
    <span className={cn("inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide", tones[tone], className)}>
      {children}
    </span>
  );
}

/** Edad mínima. +18 en oscuro, +16 en verde tropical. */
export function AgeBadge({ age, className }: { age: number; className?: string }) {
  return (
    <span
      title={ageTitle(age)}
      className={cn(
        "inline-flex items-center rounded-full px-2 py-0.5 text-[11.5px] font-bold tabular-nums",
        isAdultOnly(age) ? "bg-text text-white ring-1 ring-white/30" : "bg-tropical text-tropical-ink",
        className,
      )}
    >
      {ageLabel(age)}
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

export function EmptyState({ title, text, action }: { title: string; text?: string; action?: React.ReactNode }) {
  return (
    <div className="rounded-2xl border border-dashed border-line-strong bg-surface px-6 py-12 text-center">
      <h3 className="font-display text-xl">{title}</h3>
      {text && <p className="mx-auto mt-2 max-w-sm text-sm text-muted">{text}</p>}
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}

/** Etiqueta pequeña sobre los títulos (fechas, categorías…). */
export function Eyebrow({ children, className }: { children: React.ReactNode; className?: string }) {
  return <p className={cn("text-[12px] font-semibold uppercase tracking-[0.08em] text-accent", className)}>{children}</p>;
}
