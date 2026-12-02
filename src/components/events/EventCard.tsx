import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Clock, Disc3, Mic2, PartyPopper } from "lucide-react";
import { EVENT_TYPE_LABEL, formatEventDate, formatPrice, formatTime } from "@/lib/format";
import type { ClubEvent } from "@/lib/types";

const TYPE_ICON = { dj_night: Disc3, theme_party: PartyPopper, live: Mic2 } as const;

interface EventCardProps {
  event: ClubEvent;
  /** Load eagerly for above-the-fold cards. */
  priority?: boolean;
  layout?: "card" | "row";
}

export function EventCard({ event, priority = false, layout = "card" }: EventCardProps) {
  const date = formatEventDate(event.eventDate);
  const TypeIcon = TYPE_ICON[event.eventType];

  if (layout === "row") {
    return (
      <article className="glow-border group glass grid overflow-hidden rounded-3xl sm:grid-cols-[minmax(0,15rem)_1fr] md:grid-cols-[minmax(0,19rem)_1fr]">
        <div className="relative aspect-[16/10] overflow-hidden sm:aspect-auto sm:min-h-full">
          <Image
            src={event.imageUrl}
            alt={`${event.title} with ${event.headliner}`}
            fill
            loading={priority ? "eager" : "lazy"}
            sizes="(max-width: 640px) 100vw, 320px"
            className="object-cover transition-transform duration-[1.2s] ease-[var(--ease-luxe)] group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-linear-to-t from-obsidian/70 to-transparent sm:bg-linear-to-r" aria-hidden />
          <div className="absolute left-4 top-4 rounded-2xl border border-white/10 bg-obsidian/70 px-3 py-2 text-center backdrop-blur-md">
            <p className="text-[0.65rem] font-bold uppercase tracking-[0.2em] text-amber">{date.weekdayShort}</p>
            <p className="font-display text-2xl font-extrabold leading-none">{date.day}</p>
            <p className="text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-mist">{date.month}</p>
          </div>
        </div>
        <div className="flex flex-col gap-4 p-6 sm:p-7">
          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
            <span className="rounded-full bg-violet/15 px-3 py-1 text-[#c9a7ff]">{event.genre}</span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/[0.06] px-3 py-1 text-mist">
              <TypeIcon className="size-3.5" />
              {EVENT_TYPE_LABEL[event.eventType]}
            </span>
            {event.isFeatured && <span className="rounded-full bg-amber/15 px-3 py-1 text-amber">Featured</span>}
          </div>
          <div>
            <h3 className="font-display text-2xl font-bold leading-tight sm:text-3xl">{event.title}</h3>
            <p className="mt-1 font-serif text-xl italic text-amber/90">{event.headliner}</p>
          </div>
          <p className="text-sm leading-relaxed text-mist">{event.description}</p>
          <div className="mt-auto flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.07] pt-4">
            <p className="flex items-center gap-2 text-sm text-mist">
              <Clock className="size-4 text-crimson" />
              {date.full} · {formatTime(event.startTime)} – {formatTime(event.endTime)}
            </p>
            <div className="flex items-center gap-4">
              <p className="text-sm">
                <span className="text-haze">Entry </span>
                <span className="font-semibold">{event.coverCharge > 0 ? formatPrice(event.coverCharge) : "Free"}</span>
              </p>
              <Link
                href="/services#reserve"
                className="inline-flex items-center gap-1.5 rounded-full bg-ivory px-4 py-2 text-xs font-bold text-obsidian transition-transform duration-300 hover:scale-105"
              >
                Reserve <ArrowUpRight className="size-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="glow-border group relative overflow-hidden rounded-3xl">
      <div className="relative aspect-[4/5] overflow-hidden">
        <Image
          src={event.imageUrl}
          alt={`${event.title} with ${event.headliner}`}
          fill
          loading={priority ? "eager" : "lazy"}
          sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
          className="object-cover transition-transform duration-[1.2s] ease-[var(--ease-luxe)] group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-linear-to-t from-obsidian via-obsidian/40 to-transparent" aria-hidden />
        <div className="absolute inset-0 bg-linear-to-tr from-crimson/0 to-violet/0 transition-colors duration-700 group-hover:from-crimson/20 group-hover:to-violet/20" aria-hidden />
      </div>

      <div className="absolute left-5 top-5 rounded-2xl border border-white/10 bg-obsidian/60 px-3.5 py-2.5 text-center backdrop-blur-md">
        <p className="text-[0.65rem] font-bold uppercase tracking-[0.2em] text-amber">{date.weekdayShort}</p>
        <p className="font-display text-3xl font-extrabold leading-none">{date.day}</p>
        <p className="text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-mist">{date.month}</p>
      </div>
      <span className="absolute right-5 top-5 rounded-full border border-white/10 bg-obsidian/60 px-3 py-1 text-xs font-semibold text-[#d8c2ff] backdrop-blur-md">
        {event.genre}
      </span>

      <div className="absolute inset-x-0 bottom-0 p-6">
        <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-mist">
          <TypeIcon className="size-3.5 text-crimson" />
          {EVENT_TYPE_LABEL[event.eventType]} · {formatTime(event.startTime)}
        </p>
        <h3 className="mt-2 font-display text-2xl font-bold leading-tight sm:text-[1.7rem]">{event.title}</h3>
        <p className="font-serif text-lg italic text-amber/90">{event.headliner}</p>
        <div className="mt-4 flex items-center justify-between">
          <p className="text-sm text-mist">
            Entry <span className="font-semibold text-ivory">{event.coverCharge > 0 ? formatPrice(event.coverCharge) : "Free"}</span>
          </p>
          <Link
            href="/events"
            className="inline-flex items-center gap-1 text-sm font-semibold text-ivory after:absolute after:inset-0"
            aria-label={`See details for ${event.title}`}
          >
            Details
            <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}
