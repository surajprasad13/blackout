import type { Metadata } from "next";
import { ArrowDown } from "lucide-react";
import { ServicesShowcase } from "@/components/services/ServicesShowcase";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { PageHero } from "@/components/ui/PageHero";
import { getServices } from "@/lib/data";
import { IMAGES } from "@/lib/images";

export const metadata: Metadata = {
  title: "VIP Tables, Bottle Service & Private Events",
  description:
    "Reserve VIP tables, private bottle service, corporate and private event hire, guestlist access and live DJ bookings at BlackoutClub.",
};

export default async function ServicesPage() {
  const services = await getServices();

  return (
    <>
      <PageHero
        eyebrow="Services & VIP Experience"
        title={
          <>
            The night, <span className="font-serif font-normal italic text-gold">your way</span>
          </>
        }
        description="Velvet booths, Champagne parades, full venue buyouts and the city's best DJs at your private party. Every experience comes with a dedicated host."
        image={IMAGES.vipLounge}
        imageAlt="A dimly lit luxury lounge with velvet seating"
      >
        <MagneticButton href="#reserve">
          Make an Inquiry <ArrowDown className="size-4" />
        </MagneticButton>
      </PageHero>

      {services.length > 0 ? (
        <ServicesShowcase services={services} />
      ) : (
        <p className="mx-auto my-24 max-w-xl px-5 text-center text-mist">
          Our services are being updated. Please call us to make a reservation.
        </p>
      )}
    </>
  );
}
