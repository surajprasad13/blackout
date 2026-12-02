import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Clock, Mail, MapPin, Navigation, Phone } from "lucide-react";
import { ContactForm } from "@/components/forms/ContactForm";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { IMAGES } from "@/lib/images";
import { SITE, directionsUrl, mapEmbedUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact & Location",
  description: "Find BlackoutClub in the Los Angeles Arts District. Opening hours, directions, phone, email and a contact form.",
};

const container = "mx-auto w-full max-w-7xl px-5 sm:px-8";

export default function ContactPage() {
  const cards = [
    {
      icon: MapPin,
      title: "Address",
      lines: [SITE.address.line1, SITE.address.line2],
      action: { label: "Get directions", href: directionsUrl, external: true },
    },
    {
      icon: Phone,
      title: "Reservations",
      lines: [SITE.phone, "Thu – Sun, from 4 PM"],
      action: { label: "Call now", href: SITE.phoneHref, external: false },
    },
    {
      icon: Mail,
      title: "Email",
      lines: [SITE.email, "Replies within one business day"],
      action: { label: "Write to us", href: `mailto:${SITE.email}`, external: false },
    },
  ];

  return (
    <>
      <PageHero
        eyebrow="Contact & Location"
        title={
          <>
            Find your way to the <span className="font-serif font-normal italic text-gradient">dark</span>
          </>
        }
        description="Questions, press, lost property or a party you want to plan: our team is here. The entrance is on Obsidian Avenue, look for the crimson light."
        image={IMAGES.barLounge}
        imageAlt="The warm, glowing main bar at BlackoutClub"
      />

      <section className={`${container} py-20 sm:py-24`}>
        <div className="grid gap-5 md:grid-cols-3">
          {cards.map((card, i) => (
            <Reveal key={card.title} delay={i * 0.08} className="h-full">
              <div className="glow-border glass flex h-full flex-col rounded-3xl p-7">
                <span className="grid size-12 place-items-center rounded-2xl bg-linear-to-br from-crimson/30 to-violet/30">
                  <card.icon className="size-5" aria-hidden />
                </span>
                <h2 className="mt-5 font-display text-xl font-bold">{card.title}</h2>
                <div className="mt-2 space-y-1 break-words text-sm text-mist">
                  {card.lines.map((line) => (
                    <p key={line}>{line}</p>
                  ))}
                </div>
                <a
                  href={card.action.href}
                  {...(card.action.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-semibold text-amber transition-colors hover:text-ivory"
                >
                  {card.action.label} <ArrowUpRight className="size-4" />
                </a>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-[1.2fr_1fr]">
          <Reveal className="h-full">
            <div className="glass relative h-full min-h-[22rem] overflow-hidden rounded-3xl sm:min-h-[28rem]">
              <iframe
                title={`Map showing ${SITE.name} in the ${SITE.mapQuery}`}
                src={mapEmbedUrl}
                className="map-dark absolute inset-0 size-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
              <a
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-strong absolute bottom-4 left-4 inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition-colors hover:bg-white/10"
              >
                <Navigation className="size-4 text-amber" aria-hidden /> Open in Google Maps
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="h-full">
            <div className="glass h-full rounded-3xl p-7 sm:p-8">
              <h2 className="flex items-center gap-3 font-display text-xl font-bold">
                <Clock className="size-5 text-amber" aria-hidden /> Opening Hours
              </h2>
              <ul className="mt-6 divide-y divide-white/[0.07]">
                {SITE.hours.map((h) => (
                  <li key={h.days} className="flex items-center justify-between gap-4 py-4 text-sm">
                    <span className="text-ivory">{h.days}</span>
                    <span className={h.time.includes("Private") ? "text-haze" : "text-mist"}>{h.time}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-6 rounded-2xl border border-amber/20 bg-amber/[0.06] p-4 text-sm leading-relaxed text-mist">
                <span className="font-semibold text-amber">Getting here:</span> 6 min walk from Little Tokyo/Arts District
                Metro. Valet parking on Fri & Sat from 9 PM. Rideshare drop-off at Obsidian Ave & 4th St.
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className={`${container} pb-12`}>
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <Reveal>
            <p className="eyebrow">Send a message</p>
            <h2 className="mt-5 font-display text-4xl font-bold leading-[1.02] tracking-tight sm:text-5xl">
              We&apos;d love to <span className="font-serif font-normal italic text-gold">hear from you</span>
            </h2>
            <p className="mt-5 leading-relaxed text-mist">
              For table bookings, the fastest route is our{" "}
              <Link href="/services#reserve" className="text-ivory underline decoration-amber/60 underline-offset-4 hover:decoration-amber">
                VIP reservation form
              </Link>
              . For everything else, drop us a line here.
            </p>
            <h3 className="mt-10 eyebrow">Follow the night</h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {SITE.socials.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="glass inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 text-sm font-semibold text-mist transition-colors hover:text-ivory"
                  >
                    {social.label} <ArrowUpRight className="size-4" />
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="glass-strong rounded-[2rem] p-6 sm:p-10">
              <ContactForm />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
