"use client";

import { AnimatePresence, motion } from "motion/react";
import { Search, SearchX, X } from "lucide-react";
import { useDeferredValue, useMemo, useState } from "react";
import type { MenuCategory, MenuItem } from "@/lib/types";
import { DietMark, MenuCard } from "./MenuCard";

type CategoryFilter = "all" | MenuCategory;
type DietFilter = "all" | "veg" | "non-veg" | "alcoholic" | "non-alcoholic";

const CATEGORIES: { value: CategoryFilter; label: string }[] = [
  { value: "all", label: "All" },
  { value: "cocktails", label: "Cocktails" },
  { value: "mocktails", label: "Mocktails" },
  { value: "spirits", label: "Spirits" },
  { value: "champagne", label: "Champagne" },
  { value: "bites", label: "Food & Bites" },
];

const DIETS: { value: DietFilter; label: string }[] = [
  { value: "all", label: "Everything" },
  { value: "veg", label: "Veg" },
  { value: "non-veg", label: "Non-Veg" },
  { value: "alcoholic", label: "Alcoholic" },
  { value: "non-alcoholic", label: "Non-Alcoholic" },
];

function matchesDiet(item: MenuItem, diet: DietFilter) {
  switch (diet) {
    case "veg":
      return item.isVeg;
    case "non-veg":
      return !item.isVeg;
    case "alcoholic":
      return item.isAlcoholic;
    case "non-alcoholic":
      return !item.isAlcoholic;
    default:
      return true;
  }
}

export function MenuExplorer({ items }: { items: MenuItem[] }) {
  const [category, setCategory] = useState<CategoryFilter>("all");
  const [diet, setDiet] = useState<DietFilter>("all");
  const [query, setQuery] = useState("");
  const deferredQuery = useDeferredValue(query);

  const counts = useMemo(() => {
    const map: Record<string, number> = { all: items.length };
    for (const item of items) map[item.category] = (map[item.category] ?? 0) + 1;
    return map;
  }, [items]);

  const filtered = useMemo(() => {
    const q = deferredQuery.trim().toLowerCase();
    return items.filter(
      (item) =>
        (category === "all" || item.category === category) &&
        matchesDiet(item, diet) &&
        (!q ||
          item.name.toLowerCase().includes(q) ||
          item.description.toLowerCase().includes(q) ||
          item.tags.some((t) => t.toLowerCase().includes(q))),
    );
  }, [items, category, diet, deferredQuery]);

  function resetAll() {
    setCategory("all");
    setDiet("all");
    setQuery("");
  }

  return (
    <section className="mx-auto w-full max-w-7xl px-5 py-20 sm:px-8 sm:py-24">
      <div className="glass sticky top-[calc(var(--nav-height)+0.75rem)] z-30 space-y-3 rounded-3xl p-3 sm:p-4">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
          <div className="no-scrollbar flex flex-1 gap-1 overflow-x-auto" role="tablist" aria-label="Menu categories">
            {CATEGORIES.map((c) => {
              const active = category === c.value;
              return (
                <button
                  key={c.value}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setCategory(c.value)}
                  className={`relative shrink-0 rounded-full px-4 py-2.5 text-sm font-semibold transition-colors duration-300 ${
                    active ? "text-obsidian" : "text-mist hover:text-ivory"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="menu-category-pill"
                      className="absolute inset-0 rounded-full bg-linear-to-r from-[#ffe2a8] to-amber"
                      transition={{ type: "spring", stiffness: 400, damping: 34 }}
                    />
                  )}
                  <span className="relative">
                    {c.label}
                    <span className={`ml-1.5 text-xs ${active ? "text-obsidian/60" : "text-haze"}`}>{counts[c.value] ?? 0}</span>
                  </span>
                </button>
              );
            })}
          </div>
          <label className="relative block lg:w-72">
            <span className="sr-only">Search the menu</span>
            <Search className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-haze" aria-hidden />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search drinks, dishes, tags…"
              className="field !rounded-full !py-2.5 pl-11 pr-10 [&::-webkit-search-cancel-button]:hidden"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                className="absolute right-3 top-1/2 grid size-6 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-mist hover:text-ivory"
                aria-label="Clear search"
              >
                <X className="size-3.5" />
              </button>
            )}
          </label>
        </div>
        <div className="h-px bg-white/[0.07]" aria-hidden />
        <div className="no-scrollbar flex gap-2 overflow-x-auto" role="radiogroup" aria-label="Dietary and drink type">
          {DIETS.map((d) => {
            const active = diet === d.value;
            return (
              <button
                key={d.value}
                type="button"
                role="radio"
                aria-checked={active}
                onClick={() => setDiet(d.value)}
                className={`inline-flex shrink-0 items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold uppercase tracking-wider transition-all duration-300 ${
                  active ? "border-crimson/60 bg-crimson/15 text-ivory" : "border-white/[0.08] text-mist hover:border-white/20 hover:text-ivory"
                }`}
              >
                {d.value === "veg" && <DietMark isVeg />}
                {d.value === "non-veg" && <DietMark isVeg={false} />}
                {d.label}
              </button>
            );
          })}
        </div>
      </div>

      <p className="mt-8 text-sm text-haze" aria-live="polite">
        <span className="font-semibold text-ivory">{filtered.length}</span> {filtered.length === 1 ? "item" : "items"}
        {deferredQuery.trim() && (
          <>
            {" "}matching &ldquo;<span className="text-ivory">{deferredQuery.trim()}</span>&rdquo;
          </>
        )}
      </p>

      <motion.ul layout className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        <AnimatePresence mode="popLayout" initial={false}>
          {filtered.map((item, i) => (
            <motion.li
              key={item.id}
              layout
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94, transition: { duration: 0.18 } }}
              transition={{ duration: 0.35 }}
              className="h-full"
            >
              <MenuCard item={item} priority={i < 4} />
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>

      {filtered.length === 0 && (
        <div className="glass mt-6 flex flex-col items-center rounded-3xl px-6 py-16 text-center">
          <SearchX className="size-10 text-haze" aria-hidden />
          <p className="mt-4 font-display text-xl font-bold">Nothing on the menu matches that</p>
          <p className="mt-2 text-sm text-mist">Try a different search or clear the filters.</p>
          <button type="button" onClick={resetAll} className="mt-6 rounded-full bg-ivory px-5 py-2.5 text-sm font-bold text-obsidian">
            Clear all filters
          </button>
        </div>
      )}

      <div className="mt-14 flex flex-col gap-3 border-t border-white/[0.07] pt-8 text-xs leading-relaxed text-haze sm:flex-row sm:justify-between">
        <p className="flex items-center gap-4">
          <span className="inline-flex items-center gap-2">
            <DietMark isVeg /> Vegetarian
          </span>
          <span className="inline-flex items-center gap-2">
            <DietMark isVeg={false} /> Non-vegetarian
          </span>
        </p>
        <p>Prices in USD, exclusive of tax and service. Please tell your server about any allergies.</p>
      </div>
    </section>
  );
}
