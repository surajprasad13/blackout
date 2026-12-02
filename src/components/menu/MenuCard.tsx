import Image from "next/image";
import { formatPrice } from "@/lib/format";
import type { MenuItem } from "@/lib/types";

const TAG_STYLES: Record<string, string> = {
  Signature: "bg-amber/15 text-amber",
  "Chef's Special": "bg-crimson/15 text-[#ff8aa0]",
  Spicy: "bg-orange-500/15 text-orange-300",
  Bestseller: "bg-violet/20 text-[#d3b8ff]",
  Premium: "bg-amber/15 text-amber",
  "Zero Proof": "bg-emerald-500/15 text-emerald-300",
};

/** Indian-style veg / non-veg indicator: a dot inside a square outline. */
export function DietMark({ isVeg }: { isVeg: boolean }) {
  return (
    <span
      className={`grid size-4 shrink-0 place-items-center rounded-[3px] border-[1.5px] ${isVeg ? "border-veg" : "border-nonveg"}`}
      title={isVeg ? "Vegetarian" : "Non-vegetarian"}
    >
      <span className={`size-1.5 rounded-full ${isVeg ? "bg-veg" : "bg-nonveg"}`} />
      <span className="sr-only">{isVeg ? "Vegetarian" : "Non-vegetarian"}</span>
    </span>
  );
}

export function MenuCard({ item, priority = false }: { item: MenuItem; priority?: boolean }) {
  return (
    <article className="glow-border group glass flex h-full flex-col overflow-hidden rounded-3xl">
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={item.imageUrl}
          alt={item.name}
          fill
          loading={priority ? "eager" : "lazy"}
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 25vw"
          className="object-cover transition-transform duration-[1.2s] ease-[var(--ease-luxe)] group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-linear-to-t from-obsidian/80 via-transparent to-transparent" aria-hidden />
        <div className="absolute bottom-3 left-3 flex flex-wrap gap-1.5">
          {item.tags.map((tag) => (
            <span
              key={tag}
              className={`rounded-full px-2.5 py-1 text-[0.68rem] font-bold uppercase tracking-wider backdrop-blur-md ${
                TAG_STYLES[tag] ?? "bg-white/10 text-ivory"
              }`}
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-4">
          <h3 className="flex items-center gap-2 font-display text-lg font-bold leading-snug">
            <DietMark isVeg={item.isVeg} />
            {item.name}
          </h3>
          <p className="shrink-0 text-right">
            <span className="text-gold font-display text-lg font-bold">{formatPrice(item.price)}</span>
            {item.priceUnit && <span className="block text-[0.7rem] uppercase tracking-wider text-haze">/ {item.priceUnit}</span>}
          </p>
        </div>
        <p className="mt-2 text-sm leading-relaxed text-mist">{item.description}</p>
        <p className="mt-auto pt-4 text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-haze">
          {item.isAlcoholic ? "Contains alcohol" : "Alcohol-free"}
        </p>
      </div>
    </article>
  );
}
