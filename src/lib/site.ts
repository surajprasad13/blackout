export const SITE = {
  name: "BlackoutClub",
  tagline: "Where the night gets its name.",
  /** Short location line used in the hero and page copy. */
  locationLabel: "Los Angeles · Arts District",
  description:
    "BlackoutClub is a luxury nightclub in the Los Angeles Arts District with a Funktion-One sound system, world-class DJs, VIP tables and bottle service.",
  address: {
    line1: "1200 Obsidian Avenue",
    line2: "Arts District, Los Angeles, CA 90013",
  },
  /** Used for the map embed and the "Get directions" link. */
  mapQuery: "Arts District, Los Angeles, CA 90013",
  phone: "+1 (213) 555-0199",
  phoneHref: "tel:+12135550199",
  email: "reservations@blackoutclub.com",
  hours: [
    { days: "Thursday", time: "9:00 PM – 2:00 AM" },
    { days: "Friday – Saturday", time: "10:00 PM – 3:00 AM" },
    { days: "Sunday", time: "5:00 PM – 12:00 AM" },
    { days: "Monday – Wednesday", time: "Private hire only" },
  ],
  socials: [
    { label: "Instagram", href: "https://www.instagram.com/blackoutclub" },
    { label: "TikTok", href: "https://www.tiktok.com/@blackoutclub" },
    { label: "YouTube", href: "https://www.youtube.com/@blackoutclub" },
    { label: "SoundCloud", href: "https://soundcloud.com/blackoutclub" },
  ],
} as const;

export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/events", label: "Events" },
  { href: "/services", label: "VIP" },
  { href: "/menu", label: "Menu" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact" },
] as const;

export const mapEmbedUrl = `https://www.google.com/maps?q=${encodeURIComponent(SITE.mapQuery)}&z=15&output=embed`;
export const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(SITE.mapQuery)}`;
