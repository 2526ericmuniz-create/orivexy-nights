import type { CatalogRepository } from "../repository";
import type { EventItem } from "@/domain/types";
import { madridDate, madridYmd } from "@/lib/utils";
import { NIGHT_START_HOUR } from "@/domain/night";
import { CATEGORIES, CLUBS, EVENT_TEMPLATES, type EventTemplate } from "./seed";

/** Noche actual en Barcelona (de 06:00 a 06:00). */
function nightBase(now: Date) {
  const shifted = new Date(now.getTime() - NIGHT_START_HOUR * 3600_000);
  const [y, m, d] = madridYmd(shifted).split("-").map(Number);
  return { y, m, d, dow: new Date(Date.UTC(y, m - 1, d)).getUTCDay() };
}

/** Convierte una plantilla semanal en un evento con fecha concreta. */
function materialize(t: EventTemplate, now: Date): EventItem {
  const base = nightBase(now);
  const delta = ((t.weekday - base.dow + 7) % 7) + t.week * 7;
  const day = new Date(Date.UTC(base.y, base.m - 1, base.d + delta));
  const starts = madridDate(day.getUTCFullYear(), day.getUTCMonth() + 1, day.getUTCDate(), t.hour, t.minute);
  return {
    slug: t.slug,
    title: t.title,
    club: t.club,
    category: t.category,
    starts_at: starts,
    ends_at: new Date(starts.getTime() + t.durationH * 3600_000),
    min_age: t.min_age,
    hue: t.hue,
    featured: t.featured,
    interest: t.interest,
    lineup: t.lineup,
    description: t.description,
    photo: t.photo,
    ticket: t.ticket,
    clubData: CLUBS.find((c) => c.slug === t.club)!,
    categoryData: CATEGORIES.find((c) => c.slug === t.category)!,
    is_demo: true,
  };
}

const findTemplate = (slug: string) => EVENT_TEMPLATES.find((t) => t.slug === slug);

export const demoRepository: CatalogRepository = {
  source: "demo",

  categories: () => CATEGORIES,
  category: (slug) => CATEGORIES.find((c) => c.slug === slug),

  clubs: () => CLUBS,
  club: (slug) => CLUBS.find((c) => c.slug === slug),

  upcomingEvents: (now) =>
    EVENT_TEMPLATES.map((t) => materialize(t, now))
      .filter((e) => e.ends_at > now)
      .sort((a, b) => a.starts_at.getTime() - b.starts_at.getTime()),

  event: (slug, now) => {
    const t = findTemplate(slug);
    return t ? materialize(t, now) : undefined;
  },

  eventSlugs: () => EVENT_TEMPLATES.map((t) => t.slug),
  clubSlugs: () => CLUBS.map((c) => c.slug),

  eventSummary: (slug) => {
    const t = findTemplate(slug);
    const club = t && CLUBS.find((c) => c.slug === t.club);
    return t && club ? { slug, title: t.title, clubName: club.name, district: club.district, min_age: t.min_age } : undefined;
  },
};
