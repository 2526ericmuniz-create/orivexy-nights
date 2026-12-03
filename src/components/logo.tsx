import Link from "next/link";
import { useId } from "react";
import { cn } from "@/lib/utils";

/** Símbolo de la marca: luna creciente y estrella sobre un cuadrado redondeado morado → verde. */
export function LogoMark({ size = 32, className }: { size?: number; className?: string }) {
  const id = useId().replace(/:/g, "");
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden className={cn("shrink-0", className)}>
      <defs>
        <linearGradient id={`${id}g`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#7c3aed" />
          <stop offset="0.55" stopColor="#5b21b6" />
          <stop offset="1" stopColor="#12d18e" />
        </linearGradient>
        <mask id={`${id}m`}>
          <rect width="64" height="64" fill="#fff" />
          <circle cx="40" cy="25" r="14.5" fill="#000" />
        </mask>
      </defs>
      <rect width="64" height="64" rx="17" fill={`url(#${id}g)`} />
      <circle cx="30.5" cy="34" r="17.5" fill="#fff" mask={`url(#${id}m)`} />
      <path d="M44.5 16.5l1.5 4.2 4.2 1.5-4.2 1.5-1.5 4.2-1.5-4.2-4.2-1.5 4.2-1.5z" fill="#fff" />
    </svg>
  );
}

export function Logo({ className, href = "/", size = "md" }: { className?: string; href?: string; size?: "md" | "lg" }) {
  const lg = size === "lg";
  return (
    <Link href={href} className={cn("inline-flex items-center gap-2.5", className)} aria-label="ORIVEXY NIGHTS, inicio">
      <LogoMark size={lg ? 44 : 32} />
      <span className="flex flex-col leading-none">
        <span className={cn("font-display font-extrabold tracking-[-0.01em] text-text", lg ? "text-[26px]" : "text-[19px]")}>ORIVEXY</span>
        <span className={cn("mt-[3px] font-display font-semibold uppercase text-tropical-text", lg ? "text-[11px] tracking-[0.62em]" : "text-[8.5px] tracking-[0.6em]")}>Nights</span>
      </span>
    </Link>
  );
}
