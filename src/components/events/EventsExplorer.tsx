"use client";

import { AnimatePresence, motion } from "motion/react";
import { CalendarX2 } from "lucide-react";
import { useMemo, useState } from "react";
import { formatEventDate } from "@/lib/format";
import type { ClubEvent } from "@/lib/types";
import { EventCard } from "./EventCard";

const ALL = "all";

function Chip({
  active,
  onClick,
  children,
  layoutId,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
  layoutId: string;
}) {
  return (
    <button
      type="button"
      role="tab"
      aria-selected={active}
      onClick={onClick}
      className={`relative shrink-0 rounded-full px-5 py-2.5 text-sm font-semibold transition-colors duration-300 ${
        active ? "text-obsidian" : "text-mist hover:text-ivory"
      }`}
    >
      {active && (
        <motion.span
          layoutId={layoutId}
          className="absolute inset-0 rounded-full bg-linear-to-r from-[#ffe2a8] to-amber"
          transition={{ type: "spring", stiffness: 400, damping: 34 }}
        />
      )}
      <span className="relative">{children}</span>
    </button>
  );
}

export function EventsExplorer({ events }: { events: ClubEvent[] }) {
  const [genre, setGenre] = useState<string>(ALL);
  const [date, setDate] = useState<string>(ALL);

  const genres = useMemo(() => Array.from(new Set(events.map((e) => e.genre))).sort(), [events]);

  // Dates available for the selected genre, so the date tabs never lead to an empty list.
  const dates = useMemo(() => {
    const pool = genre === ALL ? events : events.filter((e) => e.genre === genre);
    return Array.from(new Set(pool.map((e) => e.eventDate))).sort();
  }, [events, genre]);

  const activeDate = date !== ALL && !dates.includes(date) ? ALL : date;

  const filtered = useMemo(
    () =>
      events.filter(
        (e) => (genre === ALL || e.genre === genre) && (activeDate === ALL || e.eventDate === activeDate),
      ),
    [events, genre, activeDate],
  );

  return (
    <section className="mx-auto w-full max-w-7xl px-5 py-20 sm:px-8 sm:py-24">
      <div className="glass sticky top-[calc(var(--nav-height)+0.75rem)] z-30 space-y-3 rounded-3xl p-3 sm:p-4">
        <div className="no-scrollbar flex gap-1 overflow-x-auto" role="tablist" aria-label="Filter by genre">
          <Chip active={genre === ALL} onClick={() => setGenre(ALL)} layoutId="genre-pill">
            All Genres
          </Chip>
          {genres.map((g) => (
            <Chip key={g} active={genre === g} onClick={() => setGenre(g)} layoutId="genre-pill">
              {g}
            </Chip>
          ))}
        </div>
        <div className="h-px bg-white/[0.07]" aria-hidden />
        <div className="no-scrollbar flex gap-2 overflow-x-auto" role="tablist" aria-label="Filter by date">
          <button
            type="button"
            role="tab"
            aria-selected={activeDate === ALL}
            onClick={() => setDate(ALL)}
            className={`grid min-w-[4.5rem] shrink-0 place-items-center rounded-2xl border px-3 py-2 text-xs font-bold uppercase tracking-wider transition-all duration-300 ${
              activeDate === ALL ? "border-crimson/60 bg-crimson/15 text-ivory" : "border-white/[0.07] text-mist hover:border-white/20"
            }`}
          >
            All
            <span className="text-[0.65rem] font-semibold text-haze">dates</span>
          </button>
          {dates.map((d) => {
            const f = formatEventDate(d);
            const active = activeDate === d;
            return (
              <button
                key={d}
                type="button"
                role="tab"
                aria-selected={active}
                aria-label={f.full}
                onClick={() => setDate(d)}
                className={`grid min-w-[4.5rem] shrink-0 place-items-center rounded-2xl border px-3 py-2 transition-all duration-300 ${
                  active ? "border-crimson/60 bg-crimson/15" : "border-white/[0.07] hover:border-white/20"
                }`}
              >
                <span className="text-[0.65rem] font-bold uppercase tracking-[0.18em] text-amber">{f.weekdayShort}</span>
                <span className="font-display text-xl font-extrabold leading-tight">{f.day}</span>
                <span className="text-[0.65rem] font-semibold uppercase tracking-wider text-haze">{f.month}</span>
              </button>
            );
          })}
        </div>
      </div>

      <p className="mt-8 text-sm text-haze" aria-live="polite">
        Showing <span className="font-semibold text-ivory">{filtered.length}</span> {filtered.length === 1 ? "event" : "events"}
        {genre !== ALL && (
          <>
            {" "}in <span className="text-ivory">{genre}</span>
          </>
        )}
        {activeDate !== ALL && (
          <>
            {" "}on <span className="text-ivory">{formatEventDate(activeDate).full}</span>
          </>
        )}
      </p>

      <motion.div layout className="mt-6 space-y-6">
        <AnimatePresence mode="popLayout" initial={false}>
          {filtered.map((event, i) => (
            <motion.div
              key={event.id}
              layout
              initial={{ opacity: 0, y: 24, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97, transition: { duration: 0.2 } }}
              transition={{ duration: 0.45, delay: Math.min(i, 6) * 0.04 }}
            >
              <EventCard event={event} layout="row" priority={i < 2} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {filtered.length === 0 && (
        <div className="glass mt-6 flex flex-col items-center rounded-3xl px-6 py-16 text-center">
          <CalendarX2 className="size-10 text-haze" aria-hidden />
          <p className="mt-4 font-display text-xl font-bold">No events match those filters</p>
          <p className="mt-2 text-sm text-mist">Try another genre or date. New nights are announced every Monday.</p>
          <button
            type="button"
            onClick={() => {
              setGenre(ALL);
              setDate(ALL);
            }}
            className="mt-6 rounded-full bg-ivory px-5 py-2.5 text-sm font-bold text-obsidian"
          >
            Reset filters
          </button>
        </div>
      )}
    </section>
  );
}
