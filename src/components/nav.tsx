"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Building2, CalendarDays, Heart, Home, Map } from "lucide-react";
import { Logo } from "./logo";
import { cn } from "@/lib/utils";
import { routes } from "@/config/site";
import { useUserData } from "@/user";

const SECTIONS = [
  { href: routes.home(), label: "Inicio", short: "Inicio", icon: Home },
  { href: routes.agenda(), label: "Agenda", short: "Agenda", icon: CalendarDays },
  { href: routes.map(), label: "Mapa", short: "Mapa", icon: Map },
  { href: routes.clubs(), label: "Discotecas", short: "Clubs", icon: Building2 },
  { href: routes.plans(), label: "Mis planes", short: "Planes", icon: Heart },
] as const;

/** ¿Está activa la sección? Inicio solo en "/", el resto también en sus subpáginas. */
function useIsActive() {
  const path = usePathname() ?? "/";
  const clean = path.replace(/\/+$/, "") || "/";
  return (href: string) => {
    const h = href.replace(/\/+$/, "") || "/";
    return h === "/" ? clean === "/" : clean === h || clean.startsWith(`${h}/`);
  };
}

export function TopNav() {
  const isActive = useIsActive();
  const data = useUserData();
  const favs = data.favEvents.length + data.savedEvents.length + data.favClubs.length;
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg/90 pt-[env(safe-area-inset-top)] backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-8 px-4 sm:px-6">
        <Logo />
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Secciones">
          {SECTIONS.map((s) => {
            const on = isActive(s.href);
            return (
              <Link
                key={s.href}
                href={s.href}
                aria-current={on ? "page" : undefined}
                className={cn(
                  "rounded-full px-3.5 py-2 text-[14px] font-medium transition-colors",
                  on ? "bg-accent-soft text-accent" : "text-muted hover:bg-surface hover:text-text",
                )}
              >
                {s.label}
                {s.href === routes.plans() && favs > 0 && (
                  <span className="ml-1.5 rounded-full bg-tropical px-1.5 py-px text-[11px] font-semibold text-tropical-ink">{favs}</span>
                )}
              </Link>
            );
          })}
        </nav>
        <Link href={routes.agenda()} className="ml-auto rounded-full bg-accent px-4 py-2 text-[13px] font-semibold text-on-accent shadow-sm shadow-accent/30 transition-colors hover:bg-accent-hover">
          Qué hay hoy
        </Link>
      </div>
    </header>
  );
}

export function BottomNav() {
  const isActive = useIsActive();
  return (
    <nav aria-label="Secciones" className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-bg/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-md lg:hidden">
      <ul className="mx-auto grid max-w-md grid-cols-5">
        {SECTIONS.map((t) => {
          const on = isActive(t.href);
          const Icon = t.icon;
          return (
            <li key={t.href}>
              <Link href={t.href} aria-current={on ? "page" : undefined} className={cn("flex flex-col items-center gap-1 py-2 text-[11px] font-medium", on ? "text-accent" : "text-muted")}>
                <span className={cn("flex h-7 w-12 items-center justify-center rounded-full transition-colors", on && "bg-accent-soft")}>
                  <Icon className="h-5 w-5" strokeWidth={on ? 2.2 : 1.8} />
                </span>
                {t.short}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
