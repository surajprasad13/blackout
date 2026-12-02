import Link from "next/link";
import { ArrowUpRight, Clock, Mail, MapPin, Phone } from "lucide-react";
import { NAV_LINKS, SITE, directionsUrl } from "@/lib/site";
import { Logo } from "./Navbar";

export function Footer() {
  return (
    <footer className="relative mt-24 overflow-hidden border-t border-white/[0.07] bg-midnight/60">
      <div className="pointer-events-none absolute -top-40 left-1/2 h-80 w-[60rem] -translate-x-1/2 rounded-full bg-crimson/10 blur-[120px]" aria-hidden />

      <div className="relative mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-mist">
              {SITE.tagline} A Funktion-One sound system, a 36-laser rig and the city&apos;s most dedicated dancefloor, all
              in the heart of the Arts District.
            </p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {SITE.socials.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="glass inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold text-mist transition-colors hover:text-ivory"
                  >
                    {social.label}
                    <ArrowUpRight className="size-3.5" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="eyebrow">Explore</h3>
            <ul className="mt-5 space-y-3 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-mist transition-colors hover:text-ivory">
                    {link.label === "VIP" ? "VIP & Services" : link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="eyebrow">Opening Hours</h3>
            <ul className="mt-5 space-y-3 text-sm">
              {SITE.hours.map((h) => (
                <li key={h.days} className="flex items-start gap-3">
                  <Clock className="mt-0.5 size-4 shrink-0 text-violet" />
                  <span>
                    <span className="block text-ivory">{h.days}</span>
                    <span className="text-mist">{h.time}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="eyebrow">Find Us</h3>
            <ul className="mt-5 space-y-4 text-sm">
              <li>
                <a href={directionsUrl} target="_blank" rel="noopener noreferrer" className="flex items-start gap-3 text-mist transition-colors hover:text-ivory">
                  <MapPin className="mt-0.5 size-4 shrink-0 text-crimson" />
                  <span>
                    {SITE.address.line1}
                    <br />
                    {SITE.address.line2}
                  </span>
                </a>
              </li>
              <li>
                <a href={SITE.phoneHref} className="flex items-center gap-3 text-mist transition-colors hover:text-ivory">
                  <Phone className="size-4 shrink-0 text-crimson" />
                  {SITE.phone}
                </a>
              </li>
              <li>
                <a href={`mailto:${SITE.email}`} className="flex items-center gap-3 break-all text-mist transition-colors hover:text-ivory">
                  <Mail className="size-4 shrink-0 text-crimson" />
                  {SITE.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-white/[0.07] pt-8 text-xs text-haze sm:flex-row sm:items-center sm:justify-between">
          <p>© {SITE.name}. All rights reserved. Strictly 21+ with valid photo ID.</p>
          <p>Please drink responsibly. Never drink and drive.</p>
        </div>
      </div>
    </footer>
  );
}
