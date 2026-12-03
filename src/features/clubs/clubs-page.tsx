"use client";

import { PageShell, Section } from "@/components/section";
import { routes } from "@/config/site";
import { useClubs, useNow, useUpcomingEvents } from "@/data/hooks";
import { ClubsGrid } from "./clubs-grid";

export function ClubsPage() {
  const now = useNow();
  const events = useUpcomingEvents(now);
  const clubs = useClubs();
  return (
    <PageShell>
      <Section page id="discotecas" title="Discotecas" intro="Ambiente, acceso y próximas fechas de cada club." more={{ href: routes.map(), label: "Ver en el mapa" }}>
        <ClubsGrid clubs={clubs} events={events} />
      </Section>
    </PageShell>
  );
}
