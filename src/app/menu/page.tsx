import type { Metadata } from "next";
import { MenuExplorer } from "@/components/menu/MenuExplorer";
import { PageHero } from "@/components/ui/PageHero";
import { getMenuItems } from "@/lib/data";
import { IMAGES } from "@/lib/images";

export const metadata: Metadata = {
  title: "Bar & Food Menu",
  description:
    "Signature cocktails, mocktails, premium spirits, Champagne and bar bites at BlackoutClub. Browse and filter our digital menu.",
};

export default async function MenuPage() {
  const items = await getMenuItems();

  return (
    <>
      <PageHero
        eyebrow="Digital Menu"
        title={
          <>
            Pour <span className="font-serif font-normal italic text-gold">decisions</span>, perfected
          </>
        }
        description="Award-winning signature cocktails, a reserve spirits list, Champagne for every celebration and late-night bites from our kitchen."
        image={IMAGES.bartenderViolet}
        imageAlt="A bartender pouring a cocktail under violet light"
      />
      {items.length > 0 ? (
        <MenuExplorer items={items} />
      ) : (
        <p className="glass mx-auto my-24 max-w-xl rounded-3xl p-10 text-center text-mist">
          Our menu is being refreshed. Please ask your server for tonight&apos;s list.
        </p>
      )}
    </>
  );
}
