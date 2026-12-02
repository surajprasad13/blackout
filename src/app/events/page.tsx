import type { Metadata } from "next";
import { EventsExplorer } from "@/components/events/EventsExplorer";
import { CtaBanner } from "@/components/home/HomeSections";
import { PageHero } from "@/components/ui/PageHero";
import { getUpcomingEvents } from "@/lib/data";
import { IMAGES } from "@/lib/images";

export const metadata: Metadata = {
  title: "Events & Lineup",
  description: "Upcoming DJ nights, theme parties and live performances at BlackoutClub. Filter the lineup by genre and date.",
};

export default async function EventsPage() {
  const events = await getUpcomingEvents();

  return (
    <>
      <PageHero
        eyebrow="Events & Lineup"
        title={
          <>
            Every night, a <span className="font-serif font-normal italic text-gradient">new world</span>
          </>
        }
        description="Resident legends, touring headliners, immersive theme parties and live shows. Filter by genre or date to find your night."
        image={IMAGES.concertHands}
        imageAlt="A crowd with hands raised toward a lit stage"
      />
      {events.length > 0 ? (
        <EventsExplorer events={events} />
      ) : (
        <p className="glass mx-auto my-24 max-w-xl rounded-3xl p-10 text-center text-mist">
          The next lineup is being finalised. Check back soon or follow us on Instagram for announcements.
        </p>
      )}
      <CtaBanner />
    </>
  );
}
