"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Building2, Compass, Heart, Home, Map, Search } from "lucide-react";
import { Logo } from "./logo";
import { cn } from "@/lib/utils";
import { useLocalData } from "@/lib/store";

const TABS = [
  { href: "/", label: "Inicio", icon: Home },
  { href: "/explorar/", label: "Explorar", icon: Compass },
  { href: "/mapa/", label: "Mapa", icon: Map },
  { href: "/favoritos/", label: "Favoritos", icon: Heart },
  { href: "/discotecas/", label: "Clubs", icon: Building2 },
];

function isActive(path: string, href: string) {
  if (href === "/") return path === "/";
  return path.startsWith(href.replace(/\/$/, ""));
}

export function TopNav() {
  const path = usePathname();
  const data = useLocalData();
  const favs = data.favEvents.length + data.savedEvents.length + data.favClubs.length;
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg/75 pt-[env(safe-area-inset-top)] backdrop-blur-xl backdrop-saturate-150">
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-6 px-4 sm:px-6">
        <Logo />
        <nav className="hidden items-center gap-1 md:flex" aria-label="Principal">
          {TABS.map((t) => (
            <Link
              key={t.href}
              href={t.href}
              className={cn(
                "relative rounded-full px-4 py-2 text-sm font-medium transition",
                isActive(path, t.href) ? "bg-white/8 text-text" : "text-muted hover:text-text",
              )}
            >
              {t.label === "Clubs" ? "Discotecas" : t.label}
              {t.href === "/favoritos/" && favs > 0 && (
                <span className="ml-1.5 rounded-full bg-accent px-1.5 py-0.5 text-[10px] font-bold text-white">{favs}</span>
              )}
            </Link>
          ))}
        </nav>
        <Link href="/explorar/?foco=1" aria-label="Buscar" className="ml-auto rounded-full p-2.5 text-muted transition hover:bg-white/5 hover:text-text">
          <Search className="h-5 w-5" />
        </Link>
      </div>
    </header>
  );
}

export function BottomNav() {
  const path = usePathname();
  return (
    <nav aria-label="Principal" className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-bg/85 pb-[env(safe-area-inset-bottom)] backdrop-blur-xl backdrop-saturate-150 md:hidden">
      <ul className="mx-auto grid max-w-md grid-cols-5">
        {TABS.map((t) => {
          const active = isActive(path, t.href);
          return (
            <li key={t.href}>
              <Link href={t.href} aria-current={active ? "page" : undefined} className="flex flex-col items-center gap-1 py-2.5 text-[10.5px] font-medium">
                <t.icon className={cn("h-[22px] w-[22px] transition", active ? "text-accent" : "text-muted")} strokeWidth={active ? 2.4 : 1.8} />
                <span className={active ? "text-text" : "text-muted"}>{t.label}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
