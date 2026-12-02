import Link from "next/link";
import { cn } from "@/lib/utils";

export function Logo({ className, href = "/" }: { className?: string; href?: string }) {
  return (
    <Link href={href} className={cn("inline-flex items-baseline gap-1.5", className)} aria-label="ORIVEXY NIGHTS, inicio">
      <span className="font-display text-[26px] leading-none">Orivexy</span>
      <span className="bg-accent px-1 font-mono text-[10px] font-medium uppercase leading-[1.5] tracking-[0.2em] text-black">Nights</span>
    </Link>
  );
}
