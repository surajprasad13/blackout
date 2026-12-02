import { Hero } from "@/components/home/Hero";
import { NightStory } from "@/components/home/NightStory";
import {
  CtaBanner,
  GalleryTeaser,
  GenreMarquee,
  SignaturePours,
  SoundAndLight,
  StatsStrip,
  Testimonials,
  VipPreview,
  WeekendHighlights,
} from "@/components/home/HomeSections";
import { getMenuItems, getServices, getUpcomingEvents } from "@/lib/data";
import { formatEventDate, formatTime } from "@/lib/format";

export default async function HomePage() {
  const [events, services, menu] = await Promise.all([getUpcomingEvents(), getServices(), getMenuItems()]);

  const featured = events.filter((e) => e.isFeatured);
  const highlights = (featured.length >= 3 ? featured : events).slice(0, 3);
  const next = events[0];
  const nextEvent = next
    ? {
        title: next.title,
        headliner: next.headliner,
        dateLabel: `${formatEventDate(next.eventDate).full} · ${formatTime(next.startTime)}`,
      }
    : null;

  const signature = menu.filter((m) => m.isFeatured).slice(0, 4);

  return (
    <>
      <Hero nextEvent={nextEvent} />
      <GenreMarquee />
      <NightStory />
      <WeekendHighlights events={highlights} />
      <StatsStrip />
      <VipPreview services={services} />
      <SoundAndLight />
      <SignaturePours items={signature.length > 0 ? signature : menu.slice(0, 4)} />
      <Testimonials />
      <GalleryTeaser />
      <CtaBanner />
    </>
  );
}
