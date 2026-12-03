import { Section } from "@/components/section";
import { EventCard, Rail, RailItem } from "@/components/event-card";
import { fmtDate } from "@/lib/utils";
import { routes } from "@/config/site";
import { nightYmd } from "@/domain/night";
import type { EventItem } from "@/domain/types";

/** Eventos de esta noche (o de la próxima noche con eventos). */
export function Tonight({ events, now }: { events: EventItem[]; now: Date }) {
  const night = nightYmd(now);
  let list = events.filter((e) => nightYmd(e.starts_at) === night);
  let title = "Esta noche";
  if (!list.length && events[0]) {
    list = events.filter((e) => nightYmd(e.starts_at) === nightYmd(events[0].starts_at));
    title = "Próxima noche";
  }
  if (!list.length) return null;
  const ymd = nightYmd(list[0].starts_at);
  return (
    <Section
      id="esta-noche"
      n="01"
      title={title}
      intro={`${fmtDate(list[0].starts_at, { weekday: "long", day: "numeric", month: "long" })}. Con cuenta atrás para lo que empieza en las próximas horas.`}
      more={{ href: routes.agenda({ dia: ymd }), label: "Ver la noche completa" }}
    >
      <Rail>{list.map((e) => <RailItem key={e.slug}><EventCard e={e} now={now} /></RailItem>)}</Rail>
    </Section>
  );
}
