"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { ArrowDown, Check, Clock, Phone, ShieldCheck } from "lucide-react";
import { useState } from "react";
import { InquiryForm } from "@/components/forms/InquiryForm";
import { Reveal } from "@/components/ui/Reveal";
import { formatPrice } from "@/lib/format";
import { SITE } from "@/lib/site";
import type { Service } from "@/lib/types";
import { ServiceIcon } from "./ServiceIcon";

function PriceLabel({ service }: { service: Service }) {
  if (service.startingPrice === null || service.startingPrice === 0) {
    return <span className="text-gold font-display text-2xl font-bold">{service.priceNote}</span>;
  }
  return (
    <span>
      <span className="text-xs uppercase tracking-[0.18em] text-haze">From </span>
      <span className="text-gold font-display text-2xl font-bold">{formatPrice(service.startingPrice)}</span>
      <span className="ml-1 text-sm text-mist">{service.priceNote}</span>
    </span>
  );
}

export function ServicesShowcase({ services }: { services: Service[] }) {
  const [selected, setSelected] = useState(services[0]?.slug ?? "");

  function enquire(slug: string) {
    setSelected(slug);
    document.getElementById("reserve")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <>
      <section className="mx-auto w-full max-w-7xl space-y-8 px-5 py-24 sm:px-8 sm:py-32 lg:space-y-10">
        {services.map((service, i) => {
          const reversed = i % 2 === 1;
          return (
            <Reveal key={service.id}>
              <article
                id={service.slug}
                className="glow-border glass grid scroll-mt-28 overflow-hidden rounded-[2rem] lg:grid-cols-2"
              >
                <div className={`group relative min-h-[18rem] overflow-hidden sm:min-h-[22rem] ${reversed ? "lg:order-2" : ""}`}>
                  <Image
                    src={service.imageUrl}
                    alt={service.title}
                    fill
                    loading={i === 0 ? "eager" : "lazy"}
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover transition-transform duration-[1.4s] ease-[var(--ease-luxe)] group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-obsidian/70 via-transparent to-transparent" aria-hidden />
                  <span className="absolute left-6 top-6 font-display text-6xl font-extrabold text-white/15 sm:text-7xl" aria-hidden>
                    0{i + 1}
                  </span>
                </div>
                <div className="flex flex-col p-7 sm:p-10 lg:p-12">
                  <span className="grid size-14 place-items-center rounded-2xl bg-linear-to-br from-crimson/30 via-violet/25 to-amber/20 text-amber">
                    <ServiceIcon name={service.icon} className="size-6" />
                  </span>
                  <h2 className="mt-6 font-display text-3xl font-bold leading-tight sm:text-4xl">{service.title}</h2>
                  <p className="mt-2 font-serif text-xl italic text-amber/90">{service.tagline}</p>
                  <p className="mt-5 leading-relaxed text-mist">{service.description}</p>
                  <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                    {service.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2.5 text-sm text-ivory/90">
                        <Check className="mt-0.5 size-4 shrink-0 text-amber" aria-hidden />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-8 flex flex-wrap items-center justify-between gap-5 border-t border-white/[0.08] pt-6">
                    <PriceLabel service={service} />
                    <button
                      type="button"
                      onClick={() => enquire(service.slug)}
                      className="inline-flex min-h-11 items-center gap-2 rounded-full bg-ivory px-6 py-2.5 text-sm font-bold text-obsidian transition-transform duration-300 hover:scale-105"
                    >
                      Enquire Now <ArrowDown className="size-4" />
                    </button>
                  </div>
                </div>
              </article>
            </Reveal>
          );
        })}
      </section>

      <section id="reserve" className="relative scroll-mt-24 py-12 sm:py-20">
        <div className="pointer-events-none absolute left-1/4 top-0 size-[34rem] rounded-full bg-crimson/15 blur-[140px]" aria-hidden />
        <div className="pointer-events-none absolute bottom-0 right-0 size-[34rem] rounded-full bg-violet/15 blur-[140px]" aria-hidden />
        <div className="relative mx-auto grid w-full max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <Reveal className="lg:sticky lg:top-28 lg:self-start">
            <p className="eyebrow">Reservations & Inquiries</p>
            <h2 className="mt-5 font-display text-4xl font-bold leading-[1.02] tracking-tight sm:text-5xl">
              Let&apos;s plan your <span className="font-serif font-normal italic text-gradient">perfect night</span>
            </h2>
            <p className="mt-5 leading-relaxed text-mist">
              Tell us what you have in mind and a dedicated VIP host will come back with availability, table options
              and a tailored proposal.
            </p>
            <ul className="mt-8 space-y-4 text-sm">
              <li className="flex items-center gap-3">
                <Clock className="size-5 shrink-0 text-amber" aria-hidden />
                <span className="text-mist">Replies within 2 hours during opening hours</span>
              </li>
              <li className="flex items-center gap-3">
                <ShieldCheck className="size-5 shrink-0 text-amber" aria-hidden />
                <span className="text-mist">No payment taken until your booking is confirmed</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="size-5 shrink-0 text-amber" aria-hidden />
                <a href={SITE.phoneHref} className="text-mist transition-colors hover:text-ivory">
                  Prefer to talk? Call {SITE.phone}
                </a>
              </li>
            </ul>
          </Reveal>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "0px 0px -10% 0px" }}
            transition={{ duration: 0.8 }}
            className="glass-strong rounded-[2rem] p-6 sm:p-10"
          >
            <InquiryForm
              services={services.map((s) => ({ slug: s.slug, title: s.title }))}
              selectedService={selected}
              onServiceChange={setSelected}
            />
          </motion.div>
        </div>
      </section>
    </>
  );
}
