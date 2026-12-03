"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight, Search } from "lucide-react";
import { Cover } from "@/components/cover";
import { AgeBadge, DemoBadge } from "@/components/ui";
import { EventFavoriteButton } from "@/components/interactive";
import { fmtDate, fmtEventDate, fmtTime } from "@/lib/utils";
import { routes } from "@/config/site";
import { nextWeekendNight, nightYmd } from "@/domain/night";
import type { Category, EventItem } from "@/domain/types";

export function Hero({ events, now, categories, clubCount }: { events: EventItem[]; now: Date; categories: Category[]; clubCount: number }) {
  const router = useRouter();
  const featured = events.filter((e) => e.featured).slice(0, 6);
  const [i, setI] = useState(0);
  const [text, setText] = useState("");
  const e = featured[i % Math.max(1, featured.length)];
  const week = events.filter((x) => x.starts_at.getTime() < now.getTime() + 7 * 86400_000).length;
  const tonightYmd = nightYmd(now);
  const tonight = events.filter((x) => nightYmd(x.starts_at) === tonightYmd).length;
  const weekend = nextWeekendNight(now);

  return (
    <section id="inicio" className="relative overflow-hidden border-b border-line">
      {/* Brillos de marca */}
      <div aria-hidden className="pointer-events-none absolute -left-40 -top-40 h-[520px] w-[520px] rounded-full bg-accent/10 blur-3xl" />
      <div aria-hidden className="pointer-events-none absolute -right-32 top-40 h-[420px] w-[420px] rounded-full bg-tropical/15 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl gap-10 px-4 pb-14 pt-10 sm:px-6 lg:grid-cols-[1.1fr_1fr] lg:gap-14 lg:pt-16">
        <div className="flex flex-col">
          <p className="inline-flex w-fit items-center gap-2 rounded-full border border-line bg-bg/80 px-3 py-1 text-[13px] text-muted">
            <span className="h-2 w-2 rounded-full bg-tropical" />
            Barcelona · <span className="font-medium text-text first-letter:uppercase">{fmtDate(now, { weekday: "long", day: "numeric", month: "long" })}</span>
          </p>
          <h1 className="mt-6 font-display text-[15vw] font-extrabold leading-[0.95] tracking-[-0.04em] sm:text-7xl lg:text-[5.4rem]">
            Qué hay
            <br />
            esta <span className="text-brand">noche</span>
          </h1>
          <p className="mt-6 max-w-md text-[17px] leading-relaxed text-muted">
            La agenda de las discotecas de Barcelona, día a día. Filtra por estilo y barrio, guarda tus planes y mira dónde queda cada club.
          </p>

          <form
            role="search"
            className="mt-8 flex max-w-xl items-center gap-2 rounded-full border border-line-strong bg-bg p-1.5 shadow-sm focus-within:border-accent focus-within:ring-4 focus-within:ring-accent-soft"
            onSubmit={(ev) => {
              ev.preventDefault();
              router.push(routes.agenda({ q: text.trim() }));
            }}
          >
            <label className="relative flex-1">
              <span className="sr-only">Buscar eventos, discotecas, artistas o barrios</span>
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-faint" />
              <input value={text} onChange={(x) => setText(x.target.value)} placeholder="Techno, Gràcia, Nébula…" className="h-11 w-full bg-transparent pl-10 pr-3 text-[15px] outline-none placeholder:text-faint" type="search" />
            </label>
            <button type="submit" className="h-11 rounded-full bg-accent px-6 text-[14px] font-semibold text-on-accent hover:bg-accent-hover">Buscar</button>
          </form>

          <ul className="mt-5 flex flex-wrap gap-2 text-[13px]">
            <li>
              <Link href={routes.agenda({ dia: tonightYmd })} className="inline-flex rounded-full bg-tropical px-3.5 py-1.5 font-semibold text-tropical-ink hover:bg-tropical-hover">
                Esta noche · {tonight}
              </Link>
            </li>
            {weekend && (
              <li><Link href={routes.agenda({ dia: weekend })} className="inline-flex rounded-full border border-line-strong bg-bg px-3.5 py-1.5 font-medium hover:border-accent hover:text-accent">Este finde</Link></li>
            )}
            {categories.slice(0, 5).map((c) => (
              <li key={c.slug}>
                <Link href={routes.agenda({ estilo: c.slug })} className="inline-flex rounded-full border border-line-strong bg-bg px-3.5 py-1.5 font-medium hover:border-accent hover:text-accent">{c.name}</Link>
              </li>
            ))}
          </ul>

          <dl className="mt-auto grid grid-cols-3 gap-4 pt-10">
            {[
              [week, "eventos en 7 días"],
              [clubCount, "discotecas"],
              ["7/7", "noches a la semana"],
            ].map(([v, k]) => (
              <div key={k} className="rounded-2xl border border-line bg-bg/80 p-4">
                <dd className="font-display text-3xl font-extrabold text-accent">{v}</dd>
                <dt className="mt-1 text-[12px] text-muted">{k}</dt>
              </div>
            ))}
          </dl>
        </div>

        {e && (
          <figure className="relative">
            <Link href={routes.event(e.slug)} className="group block">
              <Cover photo={e.photo} hue={e.hue} priority alt="" className="aspect-[4/5] rounded-3xl shadow-xl shadow-accent/10">
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/0 to-black/0" />
                <div className="absolute left-4 top-4 flex gap-1.5">
                  <span className="rounded-full bg-tropical px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wide text-tropical-ink">Destacado</span>
                  <AgeBadge age={e.min_age} />
                  {e.is_demo && <DemoBadge />}
                </div>
                <figcaption className="absolute inset-x-0 bottom-0 p-6 text-white">
                  <p className="text-[13px] font-semibold uppercase tracking-[0.08em] text-tropical">{fmtEventDate(e.starts_at)} · {fmtTime(e.starts_at)}</p>
                  <p className="mt-1 font-display text-4xl font-extrabold">{e.title}</p>
                  <p className="mt-1 text-sm text-white/80">{e.clubData.name} · {e.clubData.district} · {e.categoryData.name}</p>
                </figcaption>
              </Cover>
            </Link>
            <div className="absolute right-4 top-4"><EventFavoriteButton slug={e.slug} kind="saved" compact /></div>
            {featured.length > 1 && (
              <div className="mt-4 flex items-center justify-between">
                <div className="flex gap-1.5" aria-hidden>
                  {featured.map((f, k) => <span key={f.slug} className={`h-1.5 rounded-full transition-all ${k === i ? "w-6 bg-accent" : "w-1.5 bg-line-strong"}`} />)}
                </div>
                <div className="flex gap-2">
                  <button type="button" aria-label="Destacado anterior" onClick={() => setI((x) => (x - 1 + featured.length) % featured.length)} className="flex h-10 w-10 items-center justify-center rounded-full border border-line-strong hover:border-accent hover:text-accent">
                    <ArrowLeft className="h-4 w-4" />
                  </button>
                  <button type="button" aria-label="Destacado siguiente" onClick={() => setI((x) => (x + 1) % featured.length)} className="flex h-10 w-10 items-center justify-center rounded-full bg-accent text-on-accent hover:bg-accent-hover">
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            )}
          </figure>
        )}
      </div>
    </section>
  );
}
