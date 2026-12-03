import Link from "next/link";
import { fmtEventDate, fmtTime } from "@/lib/utils";
import { routes } from "@/config/site";
import type { EventItem } from "@/domain/types";

/** Cinta con los próximos eventos. */
export function Ticker({ events }: { events: EventItem[] }) {
  const items = events.slice(0, 14);
  if (!items.length) return null;
  const row = items.map((e) => (
    <Link key={e.slug} href={routes.event(e.slug)} className="flex shrink-0 items-center gap-3 px-6 hover:underline">
      <span className="font-mono text-[12px] opacity-80">{fmtEventDate(e.starts_at)} {fmtTime(e.starts_at)}</span>
      <span className="font-display text-lg font-bold">{e.title}</span>
      <span className="text-[13px] opacity-80">@ {e.clubData.name}</span>
      <span aria-hidden className="pl-3 opacity-60">✦</span>
    </Link>
  ));
  return (
    <div className="overflow-hidden bg-tropical py-3 text-tropical-ink" aria-label="Próximos eventos">
      <div className="animate-marquee flex w-max hover:[animation-play-state:paused] motion-reduce:animate-none">
        {row}
        <div aria-hidden className="flex">{row}</div>
      </div>
    </div>
  );
}
