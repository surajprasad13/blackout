import type { Metadata } from "next";
import { GalleryGrid } from "@/components/gallery/GalleryGrid";
import { CtaBanner } from "@/components/home/HomeSections";
import { PageHero } from "@/components/ui/PageHero";
import { GALLERY } from "@/lib/content";
import { IMAGES } from "@/lib/images";

export const metadata: Metadata = {
  title: "Gallery",
  description: "Photos from past nights at BlackoutClub: the dancefloor, the DJ booth, the bar and the VIP lounge.",
};

export default function GalleryPage() {
  return (
    <>
      <PageHero
        eyebrow="Gallery"
        title={
          <>
            Proof it <span className="font-serif font-normal italic text-gradient">happened</span>
          </>
        }
        description="Confetti drops, laser storms and 4 AM grins. Browse moments from our favourite nights, then come make your own."
        image={IMAGES.confettiBlue}
        imageAlt="Confetti falling over a crowd lit in blue"
      />
      <GalleryGrid images={GALLERY} />
      <CtaBanner />
    </>
  );
}
