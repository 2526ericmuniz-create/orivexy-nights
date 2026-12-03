import Link from "next/link";
import { Section } from "@/components/section";
import { Cover } from "@/components/cover";
import { routes } from "@/config/site";
import type { Category, EventItem } from "@/domain/types";

export function Styles({ events, categories }: { events: EventItem[]; categories: Category[] }) {
  return (
    <Section id="estilos" n="04" title="Estilos" intro="Elige qué quieres escuchar y te llevamos a sus fechas.">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
        {categories.map((c) => {
          const count = events.filter((e) => e.category === c.slug).length;
          return (
            <Link key={c.slug} href={routes.agenda({ estilo: c.slug })} className="group relative block">
              <Cover photo={c.photo} hue={c.hue} className="aspect-[4/3] rounded-2xl">
                <div className="absolute inset-0 bg-gradient-to-t from-[#160e33]/85 via-[#160e33]/30 to-transparent transition-opacity group-hover:opacity-80" />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-4">
                  <span className="font-display text-2xl font-bold text-white sm:text-3xl">{c.name}</span>
                  <span className="rounded-full bg-tropical px-2 py-0.5 text-[11px] font-bold text-tropical-ink">{count}</span>
                </div>
              </Cover>
            </Link>
          );
        })}
      </div>
    </Section>
  );
}
