"use client";

import Image from "next/image";
import { AnimatePresence, motion, type PanInfo } from "motion/react";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import type { GalleryImage } from "@/lib/types";

type Filter = "all" | GalleryImage["category"];

const FILTERS: { value: Filter; label: string }[] = [
  { value: "all", label: "All Nights" },
  { value: "dancefloor", label: "Dancefloor" },
  { value: "booth", label: "The Booth" },
  { value: "lounge", label: "Bar & Lounge" },
];

const SWIPE_THRESHOLD = 60;

const noopSubscribe = () => () => {};

/** False during SSR and hydration, true afterwards: safe gate for portals. */
function useMounted() {
  return useSyncExternalStore(noopSubscribe, () => true, () => false);
}

export function GalleryGrid({ images }: { images: GalleryImage[] }) {
  const [filter, setFilter] = useState<Filter>("all");
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [direction, setDirection] = useState(0);
  const triggerRef = useRef<HTMLElement | null>(null);
  const mounted = useMounted();

  const visible = useMemo(() => (filter === "all" ? images : images.filter((i) => i.category === filter)), [images, filter]);

  const close = useCallback(() => {
    setOpenIndex(null);
    triggerRef.current?.focus();
  }, []);

  const step = useCallback(
    (delta: number) => {
      setDirection(delta);
      setOpenIndex((current) => (current === null ? current : (current + delta + visible.length) % visible.length));
    },
    [visible.length],
  );

  // Keyboard controls and scroll lock while the lightbox is open.
  useEffect(() => {
    if (openIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [openIndex, close, step]);

  function onDragEnd(_: unknown, info: PanInfo) {
    if (info.offset.x < -SWIPE_THRESHOLD) step(1);
    else if (info.offset.x > SWIPE_THRESHOLD) step(-1);
  }

  const current = openIndex === null ? null : visible[openIndex];

  return (
    <section className="mx-auto w-full max-w-7xl px-5 py-20 sm:px-8 sm:py-24">
      <div className="no-scrollbar mx-auto flex w-fit max-w-full gap-1 overflow-x-auto rounded-full glass p-1.5" role="tablist" aria-label="Filter gallery">
        {FILTERS.map((f) => {
          const active = filter === f.value;
          return (
            <button
              key={f.value}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setFilter(f.value)}
              className={`relative shrink-0 rounded-full px-5 py-2.5 text-sm font-semibold transition-colors duration-300 ${
                active ? "text-obsidian" : "text-mist hover:text-ivory"
              }`}
            >
              {active && (
                <motion.span
                  layoutId="gallery-pill"
                  className="absolute inset-0 rounded-full bg-linear-to-r from-[#ffe2a8] to-amber"
                  transition={{ type: "spring", stiffness: 400, damping: 34 }}
                />
              )}
              <span className="relative">{f.label}</span>
            </button>
          );
        })}
      </div>

      {/* Masonry via CSS columns: zero JS layout work, no layout shift (fixed aspect ratios). */}
      <div className="mt-12 columns-1 gap-4 sm:columns-2 lg:columns-3 [&>*]:mb-4">
        <AnimatePresence mode="popLayout" initial={false}>
          {visible.map((img, i) => (
            <motion.button
              key={img.id}
              type="button"
              layout
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.45 }}
              onClick={(e) => {
                triggerRef.current = e.currentTarget;
                setDirection(0);
                setOpenIndex(i);
              }}
              className="group relative block w-full break-inside-avoid overflow-hidden rounded-3xl"
              style={{ aspectRatio: img.aspect }}
              aria-label={`Open photo: ${img.alt}`}
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                loading={i < 3 ? "eager" : "lazy"}
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition-transform duration-[1.2s] ease-[var(--ease-luxe)] group-hover:scale-110"
              />
              <span className="absolute inset-0 bg-linear-to-t from-obsidian/80 via-obsidian/0 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" aria-hidden />
              <span className="absolute inset-x-4 bottom-4 flex translate-y-3 items-end justify-between gap-3 text-left opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                <span className="text-sm font-medium">{img.alt}</span>
                <span className="glass grid size-9 shrink-0 place-items-center rounded-full">
                  <Expand className="size-4" aria-hidden />
                </span>
              </span>
            </motion.button>
          ))}
        </AnimatePresence>
      </div>

      {mounted &&
        createPortal(
          <AnimatePresence>
            {current && openIndex !== null && (
              <motion.div
                key="lightbox"
                role="dialog"
                aria-modal="true"
                aria-label="Photo viewer"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="fixed inset-0 z-[70] flex flex-col bg-obsidian/95 backdrop-blur-xl"
                onClick={close}
              >
                <div className="flex items-center justify-between px-5 py-4 sm:px-8" onClick={(e) => e.stopPropagation()}>
                  <p className="text-sm text-mist">
                    <span className="font-semibold text-ivory">{openIndex + 1}</span> / {visible.length}
                  </p>
                  <button
                    type="button"
                    onClick={close}
                    autoFocus
                    className="glass grid size-11 place-items-center rounded-full transition-colors hover:bg-white/15"
                    aria-label="Close photo viewer"
                  >
                    <X className="size-5" />
                  </button>
                </div>

                <div className="relative flex flex-1 items-center justify-center overflow-hidden px-4 pb-4 sm:px-20">
                  <AnimatePresence initial={false} custom={direction} mode="popLayout">
                    <motion.div
                      key={current.id}
                      custom={direction}
                      variants={{
                        enter: (d: number) => ({ opacity: 0, x: d * 80, scale: d === 0 ? 0.94 : 1 }),
                        center: { opacity: 1, x: 0, scale: 1 },
                        exit: (d: number) => ({ opacity: 0, x: d * -80 }),
                      }}
                      initial="enter"
                      animate="center"
                      exit="exit"
                      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                      drag="x"
                      dragConstraints={{ left: 0, right: 0 }}
                      dragElastic={0.6}
                      onDragEnd={onDragEnd}
                      onClick={(e) => e.stopPropagation()}
                      className="relative h-full max-h-[78svh] w-full max-w-5xl cursor-grab active:cursor-grabbing"
                    >
                      <Image src={current.src} alt={current.alt} fill sizes="(max-width: 1024px) 100vw, 1024px" className="pointer-events-none select-none object-contain" loading="eager" />
                    </motion.div>
                  </AnimatePresence>

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      step(-1);
                    }}
                    className="glass absolute left-3 top-1/2 hidden size-12 -translate-y-1/2 place-items-center rounded-full transition-colors hover:bg-white/15 sm:grid"
                    aria-label="Previous photo"
                  >
                    <ChevronLeft className="size-6" />
                  </button>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      step(1);
                    }}
                    className="glass absolute right-3 top-1/2 hidden size-12 -translate-y-1/2 place-items-center rounded-full transition-colors hover:bg-white/15 sm:grid"
                    aria-label="Next photo"
                  >
                    <ChevronRight className="size-6" />
                  </button>
                </div>

                <p className="px-6 pb-6 text-center text-sm text-mist" onClick={(e) => e.stopPropagation()}>
                  {current.alt}
                  <span className="mt-1 block text-xs text-haze sm:hidden">Swipe to browse</span>
                </p>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body,
        )}
    </section>
  );
}
