"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Building2, CalendarDays, Heart, Home, Map } from "lucide-react";
import { Logo } from "./logo";
import { cn } from "@/lib/utils";
import { useLocalData } from "@/lib/store";

const SECTIONS = [
  { id: "inicio", label: "Inicio", icon: Home },
  { id: "agenda", label: "Agenda", icon: CalendarDays },
  { id: "top", label: "Top 10", icon: null },
  { id: "mapa", label: "Mapa", icon: Map },
  { id: "discotecas", label: "Discotecas", icon: Building2 },
  { id: "favoritos", label: "Mis planes", icon: Heart },
  { id: "guia", label: "Guía", icon: null },
] as const;

/** Sección visible en la página de inicio (resaltado del menú). */
function useActiveSection(enabled: boolean) {
  const [active, setActive] = useState("inicio");
  useEffect(() => {
    if (!enabled) return;
    const ids = ["inicio", "esta-noche", "agenda", "top", "estilos", "mapa", "discotecas", "favoritos", "guia", "faq"];
    const els = ids.map((id) => document.getElementById(id)).filter((e): e is HTMLElement => !!e);
    const io = new IntersectionObserver(
      (entries) => {
        const vis = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (vis[0]) setActive(vis[0].target.id);
      },
      { rootMargin: "-35% 0px -55% 0px" },
    );
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, [enabled]);
  return enabled ? active : null;
}

export function TopNav() {
  const path = usePathname();
  const active = useActiveSection(path === "/");
  const data = useLocalData();
  const favs = data.favEvents.length + data.savedEvents.length + data.favClubs.length;
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg/95 pt-[env(safe-area-inset-top)] backdrop-blur">
      <div className="mx-auto flex h-14 max-w-7xl items-center gap-8 px-4 sm:px-6">
        <Logo />
        <nav className="hidden items-center gap-6 lg:flex" aria-label="Secciones">
          {SECTIONS.map((s) => (
            <Link
              key={s.id}
              href={`/#${s.id}`}
              aria-current={active === s.id ? "location" : undefined}
              className={cn(
                "relative py-4 font-mono text-[12px] uppercase tracking-wider transition-colors",
                active === s.id ? "text-text after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:bg-accent" : "text-muted hover:text-text",
              )}
            >
              {s.label}
              {s.id === "favoritos" && favs > 0 && <span className="ml-1 text-accent">({favs})</span>}
            </Link>
          ))}
        </nav>
        <Link href="/#agenda" className="ml-auto rounded-sm bg-accent px-3.5 py-2 text-[12px] font-semibold uppercase tracking-wide text-black hover:bg-[#e6ff7a]">
          Qué hay hoy
        </Link>
      </div>
    </header>
  );
}

export function BottomNav() {
  const path = usePathname();
  const active = useActiveSection(path === "/");
  const tabs = SECTIONS.filter((s) => s.icon);
  return (
    <nav aria-label="Secciones" className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-bg/95 pb-[env(safe-area-inset-bottom)] backdrop-blur lg:hidden">
      <ul className="mx-auto grid max-w-md grid-cols-5">
        {tabs.map((t) => {
          const on = active === t.id;
          const Icon = t.icon!;
          return (
            <li key={t.id}>
              <Link href={`/#${t.id}`} aria-current={on ? "location" : undefined} className={cn("flex flex-col items-center gap-1 border-t-2 py-2 font-mono text-[10px] uppercase tracking-wide", on ? "border-accent text-text" : "border-transparent text-muted")}>
                <Icon className={cn("h-5 w-5", on && "text-accent")} strokeWidth={1.8} />
                {t.label === "Discotecas" ? "Clubs" : t.label === "Mis planes" ? "Planes" : t.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
