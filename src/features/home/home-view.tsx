"use client";

import { Agenda } from "@/components/event-card";
import { PageShell, Section } from "@/components/section";
import { routes } from "@/config/site";
import { useCategories, useClubs, useNow, useUpcomingEvents } from "@/data/hooks";
import { Hero } from "./hero";
import { Ticker } from "./ticker";
import { Tonight } from "@/features/tonight/tonight";
import { Top10 } from "@/features/top/top10";
import { Styles } from "@/features/styles/styles";
import { ClubsGrid } from "@/features/clubs/clubs-grid";
import { Guide } from "@/features/guide/guide";
import { Faq } from "@/features/faq/faq";

/** Portada: un resumen de cada sección con enlace a su página completa. */
export function HomeView() {
  const now = useNow();
  const events = useUpcomingEvents(now);
  const categories = useCategories();
  const clubs = useClubs();

  return (
    <>
      <Hero events={events} now={now} categories={categories} clubCount={clubs.length} />
      <Ticker events={events} />
      <PageShell>
        <Tonight events={events} now={now} />
        <Section id="proximos" n="02" title="Próximos eventos" intro="Lo siguiente en la agenda. Filtra por día, estilo y barrio en la agenda completa." more={{ href: routes.agenda(), label: "Abrir la agenda" }}>
          <Agenda events={events.slice(0, 8)} now={now} />
        </Section>
        <Top10 events={events} />
        <Styles events={events} categories={categories} />
        <Section id="discotecas" n="05" title="Discotecas" intro="Ambiente, acceso y próximas fechas de cada club." more={{ href: routes.map(), label: "Verlas en el mapa" }}>
          <ClubsGrid clubs={clubs.slice(0, 4)} events={events} />
        </Section>
        <Guide />
        <Faq />
      </PageShell>
    </>
  );
}
