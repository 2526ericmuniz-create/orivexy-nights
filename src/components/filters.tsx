"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useRef, useState, useTransition } from "react";
import { Loader2, Search, SlidersHorizontal, X } from "lucide-react";
import { cn } from "@/lib/utils";

interface Opt { value: string; label: string }

export function ExploreFilters({
  districts, clubs, categories, autoFocus,
}: { districts: string[]; clubs: Opt[]; categories: Opt[]; autoFocus?: boolean }) {
  const router = useRouter();
  const path = usePathname();
  const sp = useSearchParams();
  const [pending, start] = useTransition();
  const [q, setQ] = useState(sp.get("q") ?? "");
  const [open, setOpen] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (autoFocus) inputRef.current?.focus();
  }, [autoFocus]);

  const update = (patch: Record<string, string | null>) => {
    const next = new URLSearchParams(sp.toString());
    for (const [k, v] of Object.entries(patch)) {
      if (v) next.set(k, v);
      else next.delete(k);
    }
    next.delete("foco");
    start(() => router.replace(`${path}?${next.toString()}`, { scroll: false }));
  };

  // Búsqueda con pequeño retardo
  useEffect(() => {
    const cur = sp.get("q") ?? "";
    if (q === cur) return;
    const t = setTimeout(() => update({ q: q.trim() || null }), 300);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [q]);

  const when = sp.get("cuando") ?? "";
  const activeCount = ["zona", "club", "cat", "fecha"].filter((k) => sp.get(k)).length;

  const chip = (value: string, label: string) => (
    <button
      key={value}
      type="button"
      onClick={() => update({ cuando: when === value ? null : value, fecha: null })}
      className={cn(
        "shrink-0 rounded-full px-4 py-2 text-sm font-medium transition",
        when === value ? "bg-text text-bg" : "border border-line text-muted hover:border-line-strong hover:text-text",
      )}
    >
      {label}
    </button>
  );

  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        <label className="relative flex-1">
          <span className="sr-only">Buscar</span>
          <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-faint" />
          <input
            ref={inputRef}
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Eventos, discotecas, artistas, estilos…"
            className="field h-12 rounded-full pl-12 pr-10 text-[15px]"
            type="search"
            enterKeyHint="search"
          />
          {pending && <Loader2 className="absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 animate-spin text-muted" />}
        </label>
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          className={cn(
            "relative inline-flex h-12 items-center gap-2 rounded-full border px-4 text-sm font-medium transition",
            open || activeCount ? "border-accent/50 bg-accent-soft text-text" : "border-line text-muted hover:text-text",
          )}
        >
          <SlidersHorizontal className="h-4 w-4" />
          <span className="hidden sm:inline">Filtros</span>
          {activeCount > 0 && <span className="flex h-5 w-5 items-center justify-center rounded-full bg-accent text-[11px] font-bold text-white">{activeCount}</span>}
        </button>
      </div>

      <div className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 sm:mx-0 sm:px-0">
        {chip("hoy", "Hoy")}
        {chip("manana", "Mañana")}
        {chip("finde", "Fin de semana")}
        {chip("semana", "Próximos 7 días")}
        {chip("mes", "Este mes")}
        <div className="mx-1 w-px shrink-0 bg-line" />
        <button
          type="button"
          onClick={() => update({ orden: sp.get("orden") === "popular" ? null : "popular" })}
          className={cn(
            "shrink-0 rounded-full px-4 py-2 text-sm font-medium transition",
            sp.get("orden") === "popular" ? "bg-accent text-white" : "border border-line text-muted hover:text-text",
          )}
        >
          Más populares
        </button>
      </div>

      {open && (
        <div className="animate-rise grid gap-3 rounded-3xl border border-line bg-surface p-4 sm:grid-cols-4">
          <div>
            <label className="label" htmlFor="f-fecha">Fecha concreta</label>
            <input id="f-fecha" type="date" className="field" value={sp.get("fecha") ?? ""} onChange={(e) => update({ fecha: e.target.value || null, cuando: null })} />
          </div>
          <div>
            <label className="label" htmlFor="f-zona">Zona</label>
            <select id="f-zona" className="field" value={sp.get("zona") ?? ""} onChange={(e) => update({ zona: e.target.value || null })}>
              <option value="">Toda Barcelona</option>
              {districts.map((d) => (
                <option key={d} value={d}>{d}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="label" htmlFor="f-club">Discoteca</label>
            <select id="f-club" className="field" value={sp.get("club") ?? ""} onChange={(e) => update({ club: e.target.value || null })}>
              <option value="">Todas</option>
              {clubs.map((c) => (
                <option key={c.value} value={c.value}>{c.label}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="label" htmlFor="f-cat">Música</label>
            <select id="f-cat" className="field" value={sp.get("cat") ?? ""} onChange={(e) => update({ cat: e.target.value || null })}>
              <option value="">Todos los estilos</option>
              {categories.map((c) => (
                <option key={c.value} value={c.value}>{c.label}</option>
              ))}
            </select>
          </div>
          {activeCount > 0 && (
            <button
              type="button"
              onClick={() => update({ zona: null, club: null, cat: null, fecha: null })}
              className="inline-flex items-center gap-1.5 justify-self-start text-sm text-muted hover:text-text sm:col-span-4"
            >
              <X className="h-4 w-4" /> Quitar filtros
            </button>
          )}
        </div>
      )}
    </div>
  );
}
