"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Building2, Compass, Heart, Home, Map } from "lucide-react";
import { Logo } from "./logo";
import { cn } from "@/lib/utils";
import { useLocalData } from "@/lib/store";

const SECTIONS = [
  { id: "inicio", label: "Inicio", icon: Home },
  { id: "explorar", label: "Explorar", icon: Compass },
  { id: "top", label: "Top 10", icon: null },
  { id: "mapa", label: "Mapa", icon: Map },
  { id: "discotecas", label: "Discotecas", icon: Building2 },
  { id: "favoritos", label: "Favoritos", icon: Heart },
  { id: "guia", label: "Guía", icon: null },
] as const;

/** Sección visible en la página de inicio (resaltado del menú). */
function useActiveSection(enabled: boolean) {
  const [active, setActive] = useState("inicio");
  useEffect(() => {
    if (!enabled) return;
    const els = SECTIONS.map((s) => document.getElementById(s.id)).filter((e): e is HTMLElement => !!e);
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
  const home = path === "/";
  const active = useActiveSection(home);
  const data = useLocalData();
  const favs = data.favEvents.length + data.savedEvents.length + data.favClubs.length;
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg/75 pt-[env(safe-area-inset-top)] backdrop-blur-xl backdrop-saturate-150">
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-6 px-4 sm:px-6">
        <Logo />
        <nav className="hidden items-center gap-0.5 lg:flex" aria-label="Secciones">
          {SECTIONS.map((s) => (
            <Link
              key={s.id}
              href={`/#${s.id}`}
              aria-current={active === s.id ? "location" : undefined}
              className={cn("relative rounded-full px-3.5 py-2 text-sm font-medium transition", active === s.id ? "bg-white/8 text-text" : "text-muted hover:text-text")}
            >
              {s.label}
              {s.id === "favoritos" && favs > 0 && <span className="ml-1.5 rounded-full bg-accent px-1.5 py-0.5 text-[10px] font-bold text-white">{favs}</span>}
            </Link>
          ))}
        </nav>
        <Link href="/#explorar" className="ml-auto rounded-full bg-accent px-4 py-2 text-sm font-semibold text-white transition hover:brightness-110">
          Buscar eventos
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
    <nav aria-label="Secciones" className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-bg/85 pb-[env(safe-area-inset-bottom)] backdrop-blur-xl backdrop-saturate-150 lg:hidden">
      <ul className="mx-auto grid max-w-md grid-cols-5">
        {tabs.map((t) => {
          const on = active === t.id;
          const Icon = t.icon!;
          return (
            <li key={t.id}>
              <Link href={`/#${t.id}`} aria-current={on ? "location" : undefined} className="flex flex-col items-center gap-1 py-2.5 text-[10.5px] font-medium">
                <Icon className={cn("h-[22px] w-[22px] transition", on ? "text-accent" : "text-muted")} strokeWidth={on ? 2.4 : 1.8} />
                <span className={on ? "text-text" : "text-muted"}>{t.label === "Discotecas" ? "Clubs" : t.label}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
