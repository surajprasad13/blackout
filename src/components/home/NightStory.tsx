"use client";

import Image from "next/image";
import { motion, useMotionValue, useScroll, useSpring, useTransform, type MotionValue } from "motion/react";
import { ArrowRight, MoveRight } from "lucide-react";
import { useEffect, useRef } from "react";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { IMAGES } from "@/lib/images";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";

const MOMENTS = [
  {
    time: "9:00 PM",
    title: "Doors open",
    text: "Velvet rope, a cold glass of Champagne and the first bass notes rolling through a still-empty room.",
    image: IMAGES.barGlow,
    alt: "The backlit main bar glowing amber before the crowd arrives",
  },
  {
    time: "11:00 PM",
    title: "The warm-up",
    text: "Our residents read the room and build it slowly. The floor fills one heartbeat at a time.",
    image: IMAGES.djDeckViolet,
    alt: "A DJ's hands on the mixer under violet light",
  },
  {
    time: "12:00 AM",
    title: "Midnight parade",
    text: "Sparklers, bottles and LED signs move through the crowd to the VIP booths. Everyone turns to look.",
    image: IMAGES.partyToast,
    alt: "Friends raising their glasses at a VIP table",
  },
  {
    time: "1:30 AM",
    title: "Peak time",
    text: "The headliner takes over, 36 lasers fire at once and the Funktion-One rig shows what it was built for.",
    image: IMAGES.laserPink,
    alt: "Pink lasers sweeping above a packed dancefloor",
  },
  {
    time: "3:00 AM",
    title: "The last song",
    text: "Confetti falls, the lights come up slowly, and nobody wants to be the first to leave.",
    image: IMAGES.confettiCrowd,
    alt: "Confetti falling over the crowd at the end of the night",
  },
] as const;

/**
 * "A Night at Blackout": a pinned section where vertical scrolling drives a
 * horizontal journey through the evening. Falls back to a swipeable row when
 * the visitor prefers reduced motion.
 */
export function NightStory() {
  const reduced = usePrefersReducedMotion();
  return reduced ? <StaticStory /> : <PinnedStory />;
}

function PinnedStory() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const distance = useMotionValue(0);

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end end"] });
  const progress = useSpring(scrollYProgress, { stiffness: 170, damping: 34, mass: 0.35, restDelta: 0.0005 });
  const x = useTransform(() => -progress.get() * distance.get());
  // Images drift a little slower than their cards, which reads as depth.
  const imageShift = useTransform(progress, [0, 1], ["0%", "-12%"]);

  // Measure how far the track must travel so the last card ends flush with the viewport.
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const measure = () => distance.set(Math.max(0, track.scrollWidth - window.innerWidth));
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(track);
    window.addEventListener("resize", measure);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [distance]);

  return (
    <section ref={sectionRef} className="relative h-[420svh]" aria-label="A night at BlackoutClub">
      <div className="sticky top-0 flex h-svh flex-col justify-center overflow-hidden pt-(--nav-height)">
        <motion.div ref={trackRef} style={{ x }} className="flex w-max items-stretch gap-5 px-5 will-change-transform sm:gap-6 sm:px-8 lg:px-[max(2rem,calc((100vw-80rem)/2+2rem))]">
          <IntroCard />
          {MOMENTS.map((moment, i) => (
            <MomentCard key={moment.time} moment={moment} index={i} imageShift={imageShift} />
          ))}
          <OutroCard />
        </motion.div>

        <Timeline progress={progress} />
      </div>
    </section>
  );
}

function IntroCard() {
  return (
    <div className="flex w-[82vw] shrink-0 flex-col justify-center pr-4 sm:w-[60vw] md:w-[42vw] lg:w-[30rem]">
      <p className="eyebrow flex items-center gap-3">
        <span className="h-px w-8 bg-linear-to-r from-transparent to-amber" aria-hidden />A night at Blackout
      </p>
      <h2 className="mt-5 font-display text-5xl font-bold leading-[1.02] tracking-tight text-balance sm:text-6xl">
        Six hours. <span className="font-serif font-normal italic text-gradient">One story.</span>
      </h2>
      <p className="mt-5 max-w-md text-base leading-relaxed text-mist sm:text-lg">
        From the first pour to the final confetti drop, here&apos;s how a Saturday unfolds.
      </p>
      <p className="mt-8 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.24em] text-haze">
        Keep scrolling <MoveRight className="size-4 text-amber" aria-hidden />
      </p>
    </div>
  );
}

function MomentCard({
  moment,
  index,
  imageShift,
}: {
  moment: (typeof MOMENTS)[number];
  index: number;
  imageShift?: MotionValue<string>;
}) {
  return (
    <article className="glow-border group relative h-[62svh] min-h-[24rem] w-[82vw] shrink-0 overflow-hidden rounded-[2rem] sm:w-[60vw] md:w-[44vw] lg:w-[34rem]">
      <motion.div style={imageShift ? { x: imageShift } : undefined} className="absolute inset-y-0 left-0 w-[115%]">
        <Image
          src={moment.image}
          alt={moment.alt}
          fill
          sizes="(max-width: 640px) 95vw, (max-width: 1024px) 70vw, 40rem"
          className="object-cover transition-transform duration-[1.4s] ease-[var(--ease-luxe)] group-hover:scale-105"
        />
      </motion.div>
      <div className="absolute inset-0 bg-linear-to-t from-obsidian via-obsidian/35 to-transparent" aria-hidden />
      <span className="absolute right-6 top-5 font-display text-7xl font-extrabold text-white/10 sm:text-8xl" aria-hidden>
        0{index + 1}
      </span>
      <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
        <p className="text-gold font-display text-3xl font-extrabold sm:text-4xl">{moment.time}</p>
        <h3 className="mt-2 font-display text-2xl font-bold sm:text-3xl">{moment.title}</h3>
        <p className="mt-3 max-w-md text-sm leading-relaxed text-mist sm:text-base">{moment.text}</p>
      </div>
    </article>
  );
}

function OutroCard() {
  return (
    <div className="relative flex w-[82vw] shrink-0 flex-col justify-center overflow-hidden rounded-[2rem] border border-white/10 bg-linear-to-br from-crimson-deep/60 via-obsidian to-violet-deep/60 p-8 sm:w-[60vw] md:w-[40vw] lg:w-[28rem]">
      <div className="orb animate-float-slow -right-16 -top-16 size-64 bg-amber/25" aria-hidden />
      <p className="eyebrow">Your turn</p>
      <h3 className="mt-4 font-display text-4xl font-bold leading-tight">
        Write your own <span className="font-serif font-normal italic text-gold">3 AM</span> story.
      </h3>
      <p className="mt-4 text-mist">Tables for this weekend are going fast.</p>
      <div className="mt-8">
        <MagneticButton href="/services#reserve" variant="gold">
          Reserve a Table <ArrowRight className="size-4" />
        </MagneticButton>
      </div>
    </div>
  );
}

function Timeline({ progress }: { progress: MotionValue<number> }) {
  return (
    <div className="mx-auto mt-8 flex w-full max-w-7xl items-center gap-4 px-5 text-[0.68rem] font-bold uppercase tracking-[0.24em] text-haze sm:px-8" aria-hidden>
      <span>9 PM</span>
      <div className="relative h-px flex-1 bg-white/10">
        <motion.div style={{ scaleX: progress }} className="absolute inset-0 origin-left bg-linear-to-r from-amber via-crimson to-violet" />
      </div>
      <span>3 AM</span>
    </div>
  );
}

function StaticStory() {
  return (
    <section className="py-24" aria-label="A night at BlackoutClub">
      <div className="no-scrollbar flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-4 sm:px-8">
        <div className="snap-start">
          <IntroCard />
        </div>
        {MOMENTS.map((moment, i) => (
          <div key={moment.time} className="snap-start">
            <MomentCard moment={moment} index={i} />
          </div>
        ))}
        <div className="snap-start">
          <OutroCard />
        </div>
      </div>
    </section>
  );
}
