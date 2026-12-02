import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, AudioWaveform, Lightbulb, Quote, Sparkles, Star, Zap } from "lucide-react";
import { EventCard } from "@/components/events/EventCard";
import { MenuCard } from "@/components/menu/MenuCard";
import { ServiceIcon } from "@/components/services/ServiceIcon";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GALLERY, GENRES_MARQUEE, TESTIMONIALS } from "@/lib/content";
import { formatPrice } from "@/lib/format";
import { IMAGES } from "@/lib/images";
import type { ClubEvent, MenuItem, Service } from "@/lib/types";

const container = "mx-auto w-full max-w-7xl px-5 sm:px-8";

export function GenreMarquee() {
  const items = [...GENRES_MARQUEE, ...GENRES_MARQUEE];
  return (
    <div className="relative border-y border-white/[0.07] bg-midnight/50 py-5" aria-label="Music genres we play">
      <div className="mask-fade-x overflow-hidden">
        <div className="animate-marquee flex w-max items-center gap-10 pr-10">
          {items.map((genre, i) => (
            <span key={i} className="flex items-center gap-10 font-display text-2xl font-bold uppercase tracking-tight text-ivory/80 sm:text-3xl">
              {genre}
              <Sparkles className="size-5 text-amber" aria-hidden />
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export function WeekendHighlights({ events }: { events: ClubEvent[] }) {
  return (
    <section id="weekend" className={`${container} py-24 sm:py-32`}>
      <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
        <SectionHeading
          eyebrow="This Weekend"
          title={
            <>
              Upcoming <span className="font-serif font-normal italic text-gradient">nights</span> you can&apos;t miss
            </>
          }
          description="World-class selectors, immersive themes and live shows. Lists fill fast, so reserve early."
        />
        <Reveal delay={0.1}>
          <MagneticButton href="/events" variant="ghost">
            Full Lineup <ArrowRight className="size-4" />
          </MagneticButton>
        </Reveal>
      </div>
      {events.length > 0 ? (
        <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {events.map((event, i) => (
            <Reveal key={event.id} delay={i * 0.1}>
              <EventCard event={event} />
            </Reveal>
          ))}
        </div>
      ) : (
        <p className="glass mt-14 rounded-3xl p-10 text-center text-mist">
          The next lineup is being finalised. Follow us on Instagram for the announcement.
        </p>
      )}
    </section>
  );
}

export function StatsStrip() {
  const stats = [
    { value: "1,200", label: "Capacity across 3 rooms" },
    { value: "86K", label: "Watts of Funktion-One sound" },
    { value: "36", label: "Lasers on the main rig" },
    { value: "4.9★", label: "Average guest rating" },
  ];
  return (
    <section className={container}>
      <div className="glass grid grid-cols-2 gap-px overflow-hidden rounded-3xl lg:grid-cols-4">
        {stats.map((stat, i) => (
          <Reveal key={stat.label} delay={i * 0.08} className="bg-obsidian/40 p-7 text-center sm:p-10">
            <p className="text-gradient font-display text-4xl font-extrabold sm:text-5xl">{stat.value}</p>
            <p className="mt-2 text-xs font-semibold uppercase tracking-[0.16em] text-mist sm:text-sm">{stat.label}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function VipPreview({ services }: { services: Service[] }) {
  return (
    <section className="relative py-24 sm:py-32">
      <div className="pointer-events-none absolute right-0 top-1/3 size-[40rem] rounded-full bg-violet/15 blur-[140px]" aria-hidden />
      <div className={container}>
        <SectionHeading
          eyebrow="VIP Experience"
          align="center"
          title={
            <>
              Your night, <span className="font-serif font-normal italic text-gold">elevated</span>
            </>
          }
          description="From booth-side tables to full venue buyouts, every detail is handled by a dedicated host."
        />
        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.slice(0, 4).map((service, i) => (
            <Reveal key={service.id} delay={i * 0.08} className="h-full">
              <Link
                href={`/services#${service.slug}`}
                className="glow-border group relative flex h-full min-h-[26rem] flex-col justify-end overflow-hidden rounded-3xl p-6"
              >
                <Image
                  src={service.imageUrl}
                  alt=""
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="-z-10 object-cover transition-transform duration-[1.2s] ease-[var(--ease-luxe)] group-hover:scale-110"
                />
                <div className="absolute inset-0 -z-10 bg-linear-to-t from-obsidian via-obsidian/70 to-obsidian/10" aria-hidden />
                <span className="glass mb-auto grid size-12 place-items-center rounded-2xl text-amber">
                  <ServiceIcon name={service.icon} className="size-5" />
                </span>
                <h3 className="font-display text-xl font-bold">{service.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-mist">{service.tagline}</p>
                <p className="mt-5 flex items-center justify-between border-t border-white/10 pt-4 text-sm">
                  <span>
                    {service.startingPrice === null ? (
                      <span className="font-semibold text-amber">{service.priceNote}</span>
                    ) : service.startingPrice === 0 ? (
                      <span className="font-semibold text-amber">{service.priceNote}</span>
                    ) : (
                      <>
                        <span className="text-haze">From </span>
                        <span className="font-semibold text-amber">{formatPrice(service.startingPrice)}</span>
                      </>
                    )}
                  </span>
                  <ArrowUpRight className="size-5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </p>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function SoundAndLight() {
  const points = [
    { icon: AudioWaveform, title: "Funktion-One Vero", text: "86,000 watts tuned by the engineers behind the world's most respected clubs." },
    { icon: Lightbulb, title: "36-Laser Rig", text: "Full-colour lasers, moving heads and a 400-pixel LED ceiling programmed live." },
    { icon: Zap, title: "Pioneer CDJ-3000 Booth", text: "A festival-spec booth with Pioneer DJM-V10 and a rotary mixer on request." },
  ];
  return (
    <section className={`${container} py-24 sm:py-32`}>
      <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        <Reveal className="relative order-2 lg:order-1" x={-30} y={0}>
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem]">
            <Image src={IMAGES.laserPink} alt="Lasers cutting through haze above the dancefloor" fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
            <div className="absolute inset-0 bg-linear-to-t from-obsidian/60 to-transparent" aria-hidden />
          </div>
          <div className="glass absolute -bottom-8 -right-2 w-[55%] overflow-hidden rounded-3xl p-1.5 sm:-right-8">
            <div className="relative aspect-square overflow-hidden rounded-[1.3rem]">
              <Image src={IMAGES.speaker} alt="Close-up of a studio-grade loudspeaker" fill sizes="(max-width: 1024px) 50vw, 25vw" className="object-cover" />
            </div>
          </div>
        </Reveal>
        <div className="order-1 lg:order-2">
          <SectionHeading
            eyebrow="Sound & Light"
            title={
              <>
                Engineered to be <span className="font-serif font-normal italic text-gradient">felt</span>
              </>
            }
            description="We built the room around the sound. Every surface is acoustically treated so the bass hits hard on the floor and you can still talk at your table."
          />
          <ul className="mt-10 space-y-4">
            {points.map((point, i) => (
              <Reveal key={point.title} delay={0.1 + i * 0.08}>
                <li className="glass flex gap-4 rounded-2xl p-5">
                  <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-linear-to-br from-crimson/30 to-violet/30 text-ivory">
                    <point.icon className="size-5" />
                  </span>
                  <span>
                    <span className="block font-display font-bold">{point.title}</span>
                    <span className="mt-1 block text-sm leading-relaxed text-mist">{point.text}</span>
                  </span>
                </li>
              </Reveal>
            ))}
          </ul>
          <Reveal delay={0.4} className="mt-8">
            <Link href="/about" className="inline-flex items-center gap-2 font-semibold text-amber transition-colors hover:text-ivory">
              Discover the club <ArrowRight className="size-4" />
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function SignaturePours({ items }: { items: MenuItem[] }) {
  return (
    <section className={`${container} py-24 sm:py-32`}>
      <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
        <SectionHeading
          eyebrow="Signature Pours"
          title={
            <>
              Crafted after <span className="font-serif font-normal italic text-gold">dark</span>
            </>
          }
          description="Smoked, shaken and served with theatre. A taste of what our bar team is pouring tonight."
        />
        <Reveal delay={0.1}>
          <MagneticButton href="/menu" variant="ghost">
            View Full Menu <ArrowRight className="size-4" />
          </MagneticButton>
        </Reveal>
      </div>
      <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((item, i) => (
          <Reveal key={item.id} delay={i * 0.08} className="h-full">
            <MenuCard item={item} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function Testimonials() {
  const row = [...TESTIMONIALS, ...TESTIMONIALS];
  return (
    <section className="relative py-24 sm:py-32">
      <div className="pointer-events-none absolute left-0 top-1/4 size-[36rem] rounded-full bg-crimson/10 blur-[140px]" aria-hidden />
      <div className={container}>
        <SectionHeading
          eyebrow="Guest Vibes"
          align="center"
          title={
            <>
              What the night <span className="font-serif font-normal italic text-gradient">says</span> about us
            </>
          }
        />
      </div>
      <div className="mask-fade-x mt-16 overflow-hidden">
        <ul className="animate-marquee flex w-max gap-5 pr-5 [animation-duration:60s] hover:[animation-play-state:paused]">
          {row.map((t, i) => (
            <li key={i} aria-hidden={i >= TESTIMONIALS.length} className="glass w-[20rem] shrink-0 rounded-3xl p-7 sm:w-[26rem]">
              <Quote className="size-7 text-crimson" aria-hidden />
              <p className="mt-4 font-serif text-xl leading-snug text-ivory sm:text-2xl">&ldquo;{t.quote}&rdquo;</p>
              <div className="mt-6 flex items-center justify-between gap-4 border-t border-white/10 pt-5">
                <div>
                  <p className="font-semibold">{t.name}</p>
                  <p className="text-xs text-haze">{t.context}</p>
                </div>
                <div className="flex gap-0.5 text-amber" aria-label={`${t.rating} out of 5 stars`}>
                  {Array.from({ length: t.rating }, (_, s) => (
                    <Star key={s} className="size-4 fill-current" aria-hidden />
                  ))}
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function GalleryTeaser() {
  const picks = GALLERY.slice(0, 5);
  return (
    <section className={`${container} py-24 sm:py-32`}>
      <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
        <SectionHeading
          eyebrow="From the Floor"
          title={
            <>
              Last night, <span className="font-serif font-normal italic text-gradient">captured</span>
            </>
          }
        />
        <Reveal delay={0.1}>
          <MagneticButton href="/gallery" variant="ghost">
            Open Gallery <ArrowRight className="size-4" />
          </MagneticButton>
        </Reveal>
      </div>
      <div className="mt-14 grid auto-rows-[11rem] grid-cols-2 gap-3 sm:auto-rows-[14rem] sm:gap-4 lg:grid-cols-4">
        {picks.map((img, i) => (
          <Reveal
            key={img.id}
            delay={i * 0.06}
            className={`relative overflow-hidden rounded-3xl ${i === 0 ? "col-span-2 row-span-2" : ""} ${i === 3 ? "lg:row-span-2" : ""}`}
          >
            <Link href="/gallery" className="group block size-full" aria-label={`Open gallery: ${img.alt}`}>
              <Image
                src={img.src}
                alt={img.alt}
                fill
                sizes={i === 0 ? "(max-width: 1024px) 100vw, 50vw" : "(max-width: 1024px) 50vw, 25vw"}
                className="object-cover transition-transform duration-[1.2s] ease-[var(--ease-luxe)] group-hover:scale-110"
              />
              <span className="absolute inset-0 bg-linear-to-t from-obsidian/50 to-transparent opacity-60 transition-opacity duration-500 group-hover:opacity-0" aria-hidden />
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function CtaBanner() {
  return (
    <section className={`${container} pb-8 pt-12`}>
      <Reveal>
        <div className="relative isolate overflow-hidden rounded-[2.5rem] px-6 py-16 text-center sm:px-12 sm:py-24">
          <Image src={IMAGES.vipLounge} alt="" fill sizes="100vw" className="-z-20 object-cover" />
          <div className="absolute inset-0 -z-10 bg-linear-to-br from-crimson-deep/85 via-obsidian/85 to-violet-deep/85" aria-hidden />
          <div className="orb animate-float-slow -left-20 -top-20 -z-10 size-80 bg-amber/30" aria-hidden />
          <p className="eyebrow">Reservations open</p>
          <h2 className="mx-auto mt-5 max-w-3xl font-display text-4xl font-extrabold leading-[1.02] tracking-tight text-balance sm:text-6xl">
            The best tables go <span className="font-serif font-normal italic text-gold">first</span>.
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-mist sm:text-lg">
            Lock in your booth for this weekend. Our VIP host replies within two hours.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <MagneticButton href="/services#reserve" variant="gold">
              Book a VIP Table <ArrowRight className="size-4" />
            </MagneticButton>
            <MagneticButton href="/contact" variant="ghost">
              Talk to Our Team
            </MagneticButton>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
