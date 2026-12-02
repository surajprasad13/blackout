"use client";

import Image from "next/image";
import Link from "next/link";
import {
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
  type MotionStyle,
  type MotionValue,
} from "motion/react";
import { ArrowDown, ArrowRight, CalendarDays, ChevronsDown } from "lucide-react";
import { useRef, useState, type ReactNode } from "react";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { IMAGES } from "@/lib/images";
import { SITE } from "@/lib/site";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";

interface HeroProps {
  nextEvent: { title: string; headliner: string; dateLabel: string } | null;
}

/* ── Scroll timeline (0 → 1 across the pinned runway) ───────────────────────
   0.00–0.38  Arrive: the arch window widens to full screen, wordmark parts
   0.36–0.46  A glowing doorway opens inside the photo
   0.48–0.74  Zoom-through: the camera pushes through the doorway into image two
   0.74–0.92  Inside: headline, copy and CTAs rise into place
   0.92–1.00  Hold, then the page scrolls on                                   */
const T = {
  outerOpen: [0, 0.38],
  doorOpen: [0.36, 0.46],
  zoomThrough: [0.48, 0.74],
  reveal: 0.74,
} as const;

const CHAPTERS = ["Arrive", "Enter", "Inside"] as const;

/** Motion animates CSS custom properties at runtime; its React typings just don't list them. */
const cssVars = (vars: Record<`--${string}`, MotionValue<number>>) => vars as unknown as MotionStyle;

export function Hero({ nextEvent }: HeroProps) {
  const reduced = usePrefersReducedMotion();
  return reduced ? <StaticHero nextEvent={nextEvent} /> : <PortalHero nextEvent={nextEvent} />;
}

/* ───────────────────────────── Portal hero ───────────────────────────── */

function PortalHero({ nextEvent }: HeroProps) {
  const runwayRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: runwayRef, offset: ["start start", "end end"] });
  // A light spring takes the edge off wheel steps so the zoom feels continuous.
  const p = useSpring(scrollYProgress, { stiffness: 160, damping: 32, mass: 0.35, restDelta: 0.0005 });

  const [chapter, setChapter] = useState(0);
  const [revealed, setRevealed] = useState(false);
  useMotionValueEvent(p, "change", (v) => {
    const next = v < T.doorOpen[0] ? 0 : v < T.reveal ? 1 : 2;
    if (next !== chapter) setChapter(next);
    const isRevealed = v > T.reveal + 0.04;
    if (isRevealed !== revealed) setRevealed(isRevealed);
  });

  // Geometry → CSS variables consumed by .portal-outer / .portal-inner (globals.css)
  const outerClosed = useTransform(p, [...T.outerOpen], [1, 0]);
  const doorOpen = useTransform(p, [...T.doorOpen], [0, 1]);
  const doorExpand = useTransform(p, [...T.zoomThrough], [0, 1]);

  // Camera: counter-zoom while the window opens, then push through the doorway.
  const outerScale = useTransform(p, [0, T.outerOpen[1], T.zoomThrough[1]], [1.28, 1, 2.3]);
  const innerScale = useTransform(p, [T.doorOpen[0], T.zoomThrough[1], 1], [1.7, 1.06, 1]);

  // Wordmark parts and fades as the window grows.
  const wordOpacity = useTransform(p, [0, 0.26], [1, 0]);
  const wordScale = useTransform(p, [0, 0.3], [1, 1.12]);
  const wordSpread = useTransform(p, [0, 0.3], ["0vw", "9vw"]);
  const wordSpreadNeg = useTransform(wordSpread, (v) => `-${v}`);
  const chromeOpacity = useTransform(p, [0, 0.08], [1, 0]);
  const haloOpacity = useTransform(p, [0, 0.3], [1, 0]);

  // Caption that hangs over the doorway, then gets zoomed past.
  const captionOpacity = useTransform(p, [0.34, 0.42, 0.52, 0.6], [0, 1, 1, 0]);
  const captionY = useTransform(p, [0.34, 0.6], [20, -40]);

  // Readability scrim over the inner image, just before the copy arrives.
  const scrimOpacity = useTransform(p, [0.62, 0.8], [0, 1]);

  return (
    <section ref={runwayRef} className="relative h-[300svh] md:h-[340svh]" aria-labelledby="hero-title">
      <h1 id="hero-title" className="sr-only">
        {SITE.name}: luxury nightclub and VIP lounge, {SITE.locationLabel}
      </h1>

      <div className="sticky top-0 h-svh overflow-hidden">
        {/* Ambient glow behind the closed window */}
        <motion.div style={{ opacity: haloOpacity }} className="pointer-events-none absolute inset-0" aria-hidden>
          <div className="orb animate-float-slow left-1/2 top-1/2 size-[36rem] -translate-x-1/2 -translate-y-1/2 bg-crimson/30" />
          <div className="orb animate-float-slower left-[60%] top-[30%] size-[28rem] bg-violet/35" />
          <div className="orb animate-float-slow left-[20%] top-[60%] size-[22rem] bg-amber/15" />
        </motion.div>

        {/* Wordmark: one line behind the window on desktop, stacked around it on phones */}
        <motion.div
          style={{ opacity: wordOpacity, scale: wordScale }}
          className="pointer-events-none absolute inset-0 select-none font-display font-extrabold leading-[0.85] tracking-[-0.04em]"
          aria-hidden
        >
          <div className="absolute inset-x-0 top-[54svh] hidden -translate-y-1/2 justify-center text-[9.2vw] md:flex">
            <motion.span style={{ x: wordSpreadNeg }}>
              <RiseWord text="BLACK" delay={0.2} />
            </motion.span>
            <motion.span style={{ x: wordSpread }}>
              <RiseWord text="OUT" delay={0.5} gradient />
            </motion.span>
          </div>
          <div className="absolute inset-x-0 top-[calc(var(--nav-height)+1.5svh)] flex h-[calc(25svh-var(--nav-height)-1.5svh)] items-center justify-center text-[14vw] md:hidden">
            <RiseWord text="BLACK" delay={0.2} />
          </div>
          <div className="absolute inset-x-0 bottom-0 flex h-[17svh] items-center justify-center text-[14vw] md:hidden">
            <RiseWord text="OUT" delay={0.5} gradient />
          </div>
        </motion.div>

        {/* Arch window — everything inside is revealed by its clip-path */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.3, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0"
        >
          <motion.div style={cssVars({ "--o": outerClosed })} className="portal-outer absolute inset-0 bg-obsidian">
            {/* Image one: the crowd */}
            <motion.div style={{ scale: outerScale }} className="absolute inset-0 will-change-transform">
              <Image
                src={IMAGES.heroCrowd}
                alt="A packed dancefloor under sweeping laser beams"
                fill
                preload
                sizes="100vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-linear-to-b from-obsidian/40 via-transparent to-obsidian/60" aria-hidden />
            </motion.div>

            {/* Caption that sits over the doorway */}
            <motion.p
              style={{ opacity: captionOpacity, y: captionY }}
              className="absolute inset-x-0 top-[calc(var(--nav-height)+6svh)] px-6 text-center font-serif text-3xl italic text-ivory drop-shadow-[0_2px_20px_rgba(0,0,0,0.8)] sm:text-5xl"
              aria-hidden
            >
              Follow the light&hellip;
            </motion.p>

            {/* Image two, seen through the doorway */}
            <motion.div style={cssVars({ "--i1": doorOpen, "--i2": doorExpand })} className="portal-inner absolute inset-0">
              <motion.div style={{ scale: innerScale }} className="absolute inset-0 will-change-transform">
                <Image src={IMAGES.neonTunnel} alt="" fill sizes="100vw" className="object-cover" />
              </motion.div>
              <motion.div style={{ opacity: scrimOpacity }} className="absolute inset-0" aria-hidden>
                <div className="absolute inset-0 bg-linear-to-r from-obsidian/95 via-obsidian/70 to-obsidian/20" />
                <div className="absolute inset-0 bg-linear-to-t from-obsidian via-transparent to-obsidian/40" />
              </motion.div>

              <RevealedContent progress={p} revealed={revealed} nextEvent={nextEvent} />
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Top eyebrow + scroll cue + skip link (fade once the journey starts) */}
        <motion.p
          style={{ opacity: chromeOpacity }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9, duration: 0.8 }}
          className="eyebrow pointer-events-none absolute inset-x-0 top-[calc(var(--nav-height)+0.75rem)] hidden text-center md:block"
        >
          {SITE.locationLabel} · Est. 2019
        </motion.p>

        <motion.div
          style={{ opacity: chromeOpacity }}
          className="absolute inset-x-0 bottom-5 z-10 flex items-end justify-between px-5 sm:px-8 md:bottom-8"
        >
          <span className="flex items-center gap-3 text-[0.68rem] font-semibold uppercase tracking-[0.3em] text-mist">
            <span className="relative grid h-9 w-6 place-items-start justify-center rounded-full border border-white/25 pt-1.5" aria-hidden>
              <motion.span
                animate={{ y: [0, 10, 0], opacity: [1, 0.2, 1] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
                className="block h-2 w-1 rounded-full bg-ivory"
              />
            </span>
            <span className="hidden sm:inline">Scroll to step inside</span>
          </span>
          <a
            href="#weekend"
            className="glass inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold text-mist transition-colors hover:text-ivory"
          >
            Skip intro <ChevronsDown className="size-3.5" />
          </a>
        </motion.div>

        {/* Chapter rail */}
        <ol className="absolute right-6 top-1/2 z-10 hidden -translate-y-1/2 flex-col gap-5 lg:flex" aria-hidden>
          {CHAPTERS.map((label, i) => (
            <li key={label} className="flex items-center justify-end gap-3">
              <span
                className={`text-[0.65rem] font-bold uppercase tracking-[0.28em] transition-all duration-500 ${
                  chapter === i ? "translate-x-0 text-ivory opacity-100" : "translate-x-2 text-haze opacity-0"
                }`}
              >
                {label}
              </span>
              <span
                className={`block rounded-full transition-all duration-500 ${
                  chapter === i ? "h-8 w-1 bg-linear-to-b from-crimson to-violet" : "h-1.5 w-1 bg-white/30"
                }`}
              />
            </li>
          ))}
        </ol>
        <ProgressBar progress={p} />
      </div>
    </section>
  );
}

/** Letters rising out of a mask on first load. */
function RiseWord({ text, delay, gradient = false }: { text: string; delay: number; gradient?: boolean }) {
  return (
    <span className="inline-flex overflow-hidden pb-[0.06em]">
      {text.split("").map((letter, i) => (
        <motion.span
          key={i}
          initial={{ y: "110%" }}
          animate={{ y: "0%" }}
          transition={{ duration: 1.1, delay: delay + i * 0.06, ease: [0.22, 1, 0.36, 1] }}
          className={`inline-block ${gradient ? "text-gradient" : "text-ivory"}`}
        >
          {letter}
        </motion.span>
      ))}
    </span>
  );
}

function ProgressBar({ progress }: { progress: MotionValue<number> }) {
  return (
    <div className="absolute inset-x-0 bottom-0 z-10 h-px bg-white/10" aria-hidden>
      <motion.div style={{ scaleX: progress }} className="h-full origin-left bg-linear-to-r from-crimson via-violet to-amber" />
    </div>
  );
}

/** One line of the final reveal, staggered along the scroll timeline. */
function RevealLine({ progress, index, children, className = "" }: { progress: MotionValue<number>; index: number; children: ReactNode; className?: string }) {
  const start = T.reveal + index * 0.03;
  const opacity = useTransform(progress, [start, start + 0.08], [0, 1]);
  const y = useTransform(progress, [start, start + 0.1], [36, 0]);
  return (
    <motion.div style={{ opacity, y }} className={className}>
      {children}
    </motion.div>
  );
}

function RevealedContent({ progress, revealed, nextEvent }: { progress: MotionValue<number>; revealed: boolean } & HeroProps) {
  return (
    // `inert` keeps the hidden links out of the tab order until they are visible.
    <div inert={!revealed} className="absolute inset-0 flex items-center">
      <div className="mx-auto w-full max-w-7xl px-5 pt-(--nav-height) sm:px-8">
        <HeroCopy nextEvent={nextEvent} wrap={(i, node) => <RevealLine key={i} progress={progress} index={i}>{node}</RevealLine>} />
      </div>
    </div>
  );
}

/** Final hero copy, shared by the portal and the reduced-motion version. */
function HeroCopy({ nextEvent, wrap }: HeroProps & { wrap: (index: number, node: ReactNode) => ReactNode }) {
  const lines: ReactNode[] = [
    <p key="eyebrow" className="eyebrow flex items-center gap-3">
      <span className="relative flex size-2">
        <span className="absolute inline-flex size-full animate-ping rounded-full bg-crimson opacity-75" />
        <span className="relative inline-flex size-2 rounded-full bg-crimson" />
      </span>
      Now entering {SITE.name}
    </p>,
    <h2 key="title" className="mt-5 max-w-3xl font-display text-5xl font-extrabold leading-[0.95] tracking-tight text-balance sm:text-6xl lg:text-7xl">
      Lose yourself in the <span className="font-serif font-normal italic text-gradient">dark</span>
    </h2>,
    <p key="copy" className="mt-6 max-w-xl text-base leading-relaxed text-mist sm:text-lg text-pretty">
      A Funktion-One sound system, 36 lasers and the most wanted DJs on the planet. Velvet VIP tables, Champagne parades and a
      dancefloor that doesn&apos;t stop until 3 AM.
    </p>,
    <div key="ctas" className="mt-9 flex flex-wrap items-center gap-3 sm:gap-4">
      <MagneticButton href="/services#reserve">
        Reserve VIP Table <ArrowRight className="size-4" />
      </MagneticButton>
      <MagneticButton href="/events" variant="ghost">
        <CalendarDays className="size-4" /> See the Lineup
      </MagneticButton>
    </div>,
  ];

  if (nextEvent) {
    lines.push(
      <Link
        key="next"
        href="/events"
        className="glass group mt-10 inline-flex max-w-full items-center gap-4 rounded-2xl px-5 py-4 transition-colors hover:bg-white/10"
      >
        <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-linear-to-br from-crimson to-violet text-xs font-bold uppercase">
          Next
        </span>
        <span className="min-w-0">
          <span className="block text-xs font-semibold uppercase tracking-[0.2em] text-amber">{nextEvent.dateLabel}</span>
          <span className="block truncate font-display font-bold">
            {nextEvent.title} <span className="font-serif font-normal italic text-mist">with {nextEvent.headliner}</span>
          </span>
        </span>
        <ArrowRight className="size-4 shrink-0 text-mist transition-transform group-hover:translate-x-1" />
      </Link>,
    );
  }

  return <>{lines.map((node, i) => wrap(i, node))}</>;
}

/* ─────────────────────── Reduced-motion fallback ─────────────────────── */

function StaticHero({ nextEvent }: HeroProps) {
  return (
    <section className="relative isolate flex min-h-svh items-center overflow-hidden" aria-labelledby="hero-title">
      <h1 id="hero-title" className="sr-only">
        {SITE.name}: luxury nightclub and VIP lounge, {SITE.locationLabel}
      </h1>
      <Image src={IMAGES.neonTunnel} alt="" fill preload sizes="100vw" className="-z-20 object-cover" />
      <div className="absolute inset-0 -z-10 bg-linear-to-r from-obsidian/95 via-obsidian/75 to-obsidian/30" aria-hidden />
      <div className="absolute inset-0 -z-10 bg-linear-to-t from-obsidian via-transparent to-obsidian/50" aria-hidden />
      <div className="mx-auto w-full max-w-7xl px-5 py-24 pt-[calc(var(--nav-height)+3rem)] sm:px-8">
        <p className="mb-6 font-display text-[14vw] font-extrabold leading-[0.85] tracking-[-0.04em] sm:text-[8vw]" aria-hidden>
          BLACK<span className="text-gradient">OUT</span>
        </p>
        <HeroCopy nextEvent={nextEvent} wrap={(i, node) => <div key={i}>{node}</div>} />
        <a href="#weekend" className="mt-12 inline-flex items-center gap-2 text-sm font-semibold text-mist hover:text-ivory">
          Continue <ArrowDown className="size-4" />
        </a>
      </div>
    </section>
  );
}
