import Link from "next/link";
import { cn } from "@/lib/utils";

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden className={cn("h-7 w-7", className)}>
      <defs>
        <linearGradient id="om" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ff3d81" />
          <stop offset="1" stopColor="#8b5cf6" />
        </linearGradient>
      </defs>
      <circle cx="16" cy="16" r="11" fill="none" stroke="url(#om)" strokeWidth="3.2" />
      <path d="M20.5 6.2a11 11 0 0 1 0 19.6" fill="none" stroke="#07070b" strokeWidth="5" />
      <circle cx="22.4" cy="9.6" r="2.4" fill="#ff3d81" />
    </svg>
  );
}

export function Logo({ className, href = "/" }: { className?: string; href?: string }) {
  return (
    <Link href={href} className={cn("group inline-flex items-center gap-2.5", className)} aria-label="ORIVEXY NIGHTS, inicio">
      <LogoMark className="transition-transform duration-500 group-hover:rotate-[20deg]" />
      <span className="flex flex-col leading-none">
        <span className="font-display text-[15px] font-bold tracking-[0.14em]">ORIVEXY</span>
        <span className="mt-0.5 text-[9px] font-semibold tracking-[0.55em] text-accent">NIGHTS</span>
      </span>
    </Link>
  );
}
