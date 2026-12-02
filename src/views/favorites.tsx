"use client";

import { useState } from "react";
import { Trash2, X } from "lucide-react";
import { CLUBS, getTemplate, materialize } from "@/lib/data";
import { clearLocal, toggleIn, useLocalData, useNow } from "@/lib/store";
import { ClubCard, EventRow } from "@/components/event-card";
import { ButtonLink, EmptyState, PageTitle } from "@/components/ui";
import { cn } from "@/lib/utils";

type Tab = "favEvents" | "savedEvents" | "favClubs" | "history";
const TABS: [Tab, string][] = [
  ["favEvents", "Favoritos"],
  ["savedEvents", "Guardados"],
  ["favClubs", "Discotecas"],
  ["history", "Vistos"],
];

export function FavoritesView() {
  const data = useLocalData();
  const now = useNow();
  const [tab, setTab] = useState<Tab>("favEvents");

  const eventsOf = (slugs: string[]) =>
    now
      ? slugs
          .map(getTemplate)
          .filter((t) => !!t)
          .map((t) => materialize(t!, now))
      : [];

  return (
    <div className="mx-auto max-w-4xl px-4 pt-6 sm:px-6 sm:pt-10">
      <PageTitle title="Favoritos" subtitle="Se guardan en este navegador. No necesitas cuenta." />
      <div role="tablist" className="no-scrollbar -mx-4 mb-6 flex gap-2 overflow-x-auto px-4 sm:mx-0 sm:px-0">
        {TABS.map(([k, label]) => (
          <button
            key={k}
            role="tab"
            aria-selected={tab === k}
            onClick={() => setTab(k)}
            className={cn("shrink-0 rounded-full px-4 py-2 text-sm font-medium transition", tab === k ? "bg-text text-bg" : "border border-line text-muted hover:text-text")}
          >
            {label} <span className="ml-1 opacity-60">{data[k].length}</span>
          </button>
        ))}
      </div>

      {tab === "favClubs" ? (
        data.favClubs.length ? (
          <div className="grid gap-4 sm:grid-cols-2">
            {data.favClubs.map((s) => CLUBS.find((c) => c.slug === s)).filter(Boolean).map((c) => <ClubCard key={c!.slug} c={c!} />)}
          </div>
        ) : (
          <EmptyState title="Aún no tienes discotecas favoritas" text="Pulsa «Favorita» en la página de una discoteca." action={<ButtonLink href="/discotecas/">Ver discotecas</ButtonLink>} />
        )
      ) : data[tab].length ? (
        <ul className="space-y-3">
          {eventsOf(data[tab]).map((e) => (
            <li key={e.slug}>
              <EventRow
                e={e}
                right={
                  tab !== "history" ? (
                    <button type="button" aria-label="Quitar" onClick={() => toggleIn(tab, e.slug)} className="rounded-full p-2 text-faint transition hover:bg-white/5 hover:text-danger">
                      <X className="h-5 w-5" />
                    </button>
                  ) : null
                }
              />
            </li>
          ))}
        </ul>
      ) : (
        <EmptyState
          title={tab === "history" ? "Todavía no has visto eventos" : tab === "savedEvents" ? "No has guardado eventos" : "No tienes eventos favoritos"}
          text="Explora eventos y pulsa el corazón o el marcador para tenerlos aquí."
          action={<ButtonLink href="/explorar/">Explorar eventos</ButtonLink>}
        />
      )}

      {(data.favEvents.length + data.savedEvents.length + data.favClubs.length + data.history.length > 0) && (
        <button
          type="button"
          onClick={() => confirm("¿Borrar todos tus favoritos, guardados e historial de este navegador?") && clearLocal()}
          className="mt-10 inline-flex items-center gap-2 text-sm text-faint transition hover:text-danger"
        >
          <Trash2 className="h-4 w-4" /> Borrar mis datos de este navegador
        </button>
      )}
    </div>
  );
}
