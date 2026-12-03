"use client";

import { useState } from "react";
import { Trash2, X } from "lucide-react";
import { ClubCard, EventRow } from "@/components/event-card";
import { ButtonLink, EmptyState } from "@/components/ui";
import { cn } from "@/lib/utils";
import { routes } from "@/config/site";
import { useClubsBySlugs, useEventsBySlugs, useNow } from "@/data/hooks";
import { clearUserData, toggleIn, useUserData } from "@/user";

const NONE: string[] = [];
type Tab ="savedEvents" | "favEvents" | "favClubs" | "history";
const TABS: [Tab, string][] = [["savedEvents", "Guardados"], ["favEvents", "Favoritos"], ["favClubs", "Clubs"], ["history", "Vistos"]];

/** Guardados, favoritos e historial de este navegador. */
export function PlansPanel() {
  const now = useNow();
  const data = useUserData();
  const [tab, setTab] = useState<Tab>("savedEvents");
  const total = data.favEvents.length + data.savedEvents.length + data.favClubs.length + data.history.length;
  const items = useEventsBySlugs(tab === "favClubs" ? NONE : data[tab], now);
  const clubs = useClubsBySlugs(data.favClubs);

  return (
    <>
      <div role="tablist" className="mb-6 flex gap-1.5 overflow-x-auto rounded-full bg-surface p-1.5 sm:w-fit">
        {TABS.map(([k, label]) => (
          <button key={k} role="tab" aria-selected={tab === k} onClick={() => setTab(k)} className={cn("shrink-0 rounded-full px-4 py-2 text-[14px] font-medium transition-colors", tab === k ? "bg-bg text-accent shadow-sm" : "text-muted hover:text-text")}>
            {label} <span className={cn("ml-1 text-[12px]", tab === k ? "text-tropical-text" : "text-faint")}>{data[k].length}</span>
          </button>
        ))}
      </div>
      {tab === "favClubs" ? (
        clubs.length ? (
          <div className="grid gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">{clubs.map((c) => <ClubCard key={c.slug} c={c} />)}</div>
        ) : (
          <EmptyState title="Sin clubs favoritos" text="Pulsa «Favorita» en la ficha de una discoteca." action={<ButtonLink href={routes.clubs()}>Ver discotecas</ButtonLink>} />
        )
      ) : items.length ? (
        <div className="grid gap-x-10 lg:grid-cols-2">
          {items.map((e) => (
            <EventRow
              key={e.slug}
              e={e}
              right={tab !== "history" ? (
                <button type="button" aria-label="Quitar" onClick={() => toggleIn(tab, e.slug)} className="rounded-full p-2.5 text-faint hover:bg-danger/10 hover:text-danger"><X className="h-5 w-5" /></button>
              ) : null}
            />
          ))}
        </div>
      ) : (
        <EmptyState
          title={tab === "history" ? "Aún no has abierto ningún evento" : "Todavía no hay planes"}
          text="Usa el marcador de cualquier evento para guardarlo aquí."
          action={<ButtonLink href={routes.agenda()}>Ir a la agenda</ButtonLink>}
        />
      )}
      {total > 0 && (
        <button type="button" onClick={() => confirm("¿Borrar guardados, favoritos e historial de este navegador?") && clearUserData()} className="mt-6 inline-flex items-center gap-2 text-[13px] text-faint hover:text-danger">
          <Trash2 className="h-3.5 w-3.5" /> Borrar mis datos
        </button>
      )}
    </>
  );
}
