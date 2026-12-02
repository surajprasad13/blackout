"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "motion/react";
import { ArrowDown, ArrowRight, CalendarDays } from "lucide-react";
import { useRef } from "react";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { IMAGES } from "@/lib/images";

const WORDS = ["BLACK", "OUT"] as const;

interface HeroProps {
  nextEvent: { title: string; headliner: string; dateLabel: string } | null;
}

export function Hero({ nextEvent }: HeroProps) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "28%"]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.08, 1.22]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "45%"]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section ref={ref} className="relative isolate flex min-h-svh items-center overflow-hidden pt-(--nav-height)">
      {/* Parallax photo */}
      <motion.div style={{ y: bgY, scale: bgScale }} className="absolute inset-0 -z-30 will-change-transform">
        <Image
          src={IMAGES.heroCrowd}
          alt="A packed dancefloor under sweeping laser beams"
          fill
          preload
          sizes="100vw"
          className="object-cover"
        />
      </motion.div>

      {/* Colour grading + vignette */}
      <div className="absolute inset-0 -z-20 bg-linear-to-b from-obsidian/80 via-obsidian/45 to-obsidian" aria-hidden />
      <div className="absolute inset-0 -z-20 bg-[radial-gradient(ellipse_at_center,transparent_30%,rgba(7,6,11,0.85)_100%)]" aria-hidden />

      {/* Ambient light orbs */}
      <div className="absolute inset-0 -z-10 overflow-hidden" aria-hidden>
        <div className="orb animate-float-slow left-[-10%] top-[10%] size-[28rem] bg-crimson/35 sm:size-[36rem]" />
        <div className="orb animate-float-slower right-[-12%] top-[-5%] size-[30rem] bg-violet/40 sm:size-[40rem]" />
        <div className="orb animate-float-slow bottom-[-20%] left-[30%] size-[26rem] bg-amber/20" />
        {/* Laser sweeps */}
        <div className="absolute left-1/2 top-0 h-[140%] w-px origin-top -translate-x-1/2 rotate-[28deg] bg-linear-to-b from-crimson/70 via-crimson/10 to-transparent" />
        <div className="absolute left-1/2 top-0 h-[140%] w-px origin-top -translate-x-1/2 -rotate-[22deg] bg-linear-to-b from-violet/70 via-violet/10 to-transparent" />
        <div className="absolute left-1/2 top-0 h-[140%] w-px origin-top -translate-x-1/2 rotate-[8deg] bg-linear-to-b from-amber/50 via-amber/5 to-transparent" />
      </div>

      <motion.div style={{ y: textY, opacity: fade }} className="mx-auto w-full max-w-7xl px-5 py-20 sm:px-8">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="eyebrow flex items-center gap-3"
        >
          <span className="relative flex size-2">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-crimson opacity-75" />
            <span className="relative inline-flex size-2 rounded-full bg-crimson" />
          </span>
          Los Angeles · Arts District · Est. 2019
        </motion.p>

        <h1 className="mt-6">
          <motion.span
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.3 }}
            className="block font-serif text-3xl italic text-mist sm:text-5xl"
          >
            Lose yourself in the
          </motion.span>
          <span className="sr-only">BLACKOUT club</span>
          {/* Syne ExtraBold is very wide: phones show BLACK / OUT on two lines, larger screens one line. */}
          <span
            aria-hidden
            className="mt-2 flex flex-wrap font-display text-[14vw] font-extrabold leading-[0.9] tracking-[-0.04em] sm:text-[clamp(3rem,8.4vw,8.5rem)]"
          >
            {WORDS.map((word, w) => (
              <span key={word} className="flex basis-full overflow-hidden pb-[0.04em] sm:basis-auto">
                {word.split("").map((letter, i) => {
                  const index = w === 0 ? i : WORDS[0].length + i;
                  return (
                    <motion.span
                      key={i}
                      initial={{ y: "110%", rotate: 8 }}
                      animate={{ y: "0%", rotate: 0 }}
                      transition={{ duration: 1, delay: 0.45 + index * 0.06, ease: [0.22, 1, 0.36, 1] }}
                      className={`inline-block ${w === 1 ? "text-gradient animate-shimmer" : ""}`}
                    >
                      {letter}
                    </motion.span>
                  );
                })}
              </span>
            ))}
          </span>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 1.05 }}
          className="mt-8 max-w-xl text-base leading-relaxed text-mist sm:text-lg text-pretty"
        >
          A Funktion-One sound system, 36 lasers and the world&apos;s most wanted DJs. Velvet VIP tables,
          Champagne parades and a dancefloor that doesn&apos;t stop until 3 AM.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 1.2 }}
          className="mt-10 flex flex-wrap items-center gap-3 sm:gap-4"
        >
          <MagneticButton href="/services#reserve">
            Reserve VIP Table <ArrowRight className="size-4" />
          </MagneticButton>
          <MagneticButton href="/events" variant="ghost">
            <CalendarDays className="size-4" /> See the Lineup
          </MagneticButton>
        </motion.div>

        {nextEvent && (
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 1.4 }}
            className="mt-12"
          >
            <Link
              href="/events"
              className="glass group inline-flex max-w-full items-center gap-4 rounded-2xl px-5 py-4 transition-colors hover:bg-white/10"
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
            </Link>
          </motion.div>
        )}
      </motion.div>

      <motion.a
        href="#weekend"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8 }}
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[0.65rem] font-semibold uppercase tracking-[0.3em] text-haze sm:flex"
        aria-label="Scroll to this weekend's events"
      >
        Scroll
        <motion.span animate={{ y: [0, 8, 0] }} transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}>
          <ArrowDown className="size-4" />
        </motion.span>
      </motion.a>
    </section>
  );
}
