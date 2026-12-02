import { IMAGES, unsplash } from "./images";
import type { GalleryImage, Testimonial } from "./types";

export const TESTIMONIALS: Testimonial[] = [
  {
    quote: "The sound hits you in the chest but you can still talk at the table. Best-run VIP experience I've had in LA, by a mile.",
    name: "Daniela R.",
    context: "VIP table · Afterdark Fridays",
    rating: 5,
  },
  {
    quote: "We bought out the venue for our product launch. The production team turned it around in ten days and it looked like a festival main stage.",
    name: "Events Lead, tech startup",
    context: "Corporate buyout · 600 guests",
    rating: 5,
  },
  {
    quote: "The lasers at The Violet Room are unreal. I came for the techno and stayed for the Crimson Velvet cocktail.",
    name: "Marcus T.",
    context: "Guestlist · The Violet Room",
    rating: 5,
  },
  {
    quote: "Sparkler parade, LED sign with my name on it, and the host remembered our order all night. Felt like a movie.",
    name: "Priya N.",
    context: "Birthday bottle service",
    rating: 5,
  },
  {
    quote: "Strict door, friendly staff and a crowd that's here to dance. Exactly what this city was missing.",
    name: "Jonah W.",
    context: "Regular since opening night",
    rating: 5,
  },
];

export const GALLERY: GalleryImage[] = [
  { id: "g1", src: IMAGES.heroCrowd, alt: "Laser beams sweeping over a packed crowd", category: "dancefloor", aspect: "4 / 5" },
  { id: "g2", src: IMAGES.djDeckViolet, alt: "DJ's hands on a mixer under violet light", category: "booth", aspect: "4 / 3" },
  { id: "g3", src: IMAGES.neonTunnel, alt: "Neon light tunnel above the dancefloor", category: "dancefloor", aspect: "3 / 4" },
  { id: "g4", src: IMAGES.bartenderViolet, alt: "Bartender pouring a cocktail at the neon-lit bar", category: "lounge", aspect: "1 / 1" },
  { id: "g5", src: IMAGES.laserPink, alt: "Pink laser show over the main room", category: "dancefloor", aspect: "4 / 3" },
  { id: "g6", src: IMAGES.djSmoke, alt: "DJ performing through stage haze", category: "booth", aspect: "3 / 4" },
  { id: "g7", src: IMAGES.neonDancers, alt: "Guests dancing beneath purple neon", category: "dancefloor", aspect: "4 / 5" },
  { id: "g8", src: IMAGES.vipLounge, alt: "Velvet seating in the VIP lounge", category: "lounge", aspect: "4 / 3" },
  { id: "g9", src: IMAGES.confettiCrowd, alt: "Confetti falling over the crowd at midnight", category: "dancefloor", aspect: "1 / 1" },
  { id: "g10", src: IMAGES.stagePink, alt: "Performer on stage in pink and blue lights", category: "booth", aspect: "4 / 5" },
  { id: "g11", src: IMAGES.barGlow, alt: "Backlit bar shelves glowing amber", category: "lounge", aspect: "3 / 4" },
  { id: "g12", src: IMAGES.neonLaser, alt: "Violet laser sculpture over silhouettes", category: "dancefloor", aspect: "4 / 3" },
  { id: "g13", src: IMAGES.redSilhouette, alt: "Crimson light flooding the dancefloor", category: "dancefloor", aspect: "1 / 1" },
  { id: "g14", src: IMAGES.partyToast, alt: "Friends raising glasses at a VIP table", category: "lounge", aspect: "4 / 5" },
  { id: "g15", src: IMAGES.stageSparkle, alt: "Sparkling stage lights over raised hands", category: "booth", aspect: "4 / 3" },
  { id: "g16", src: IMAGES.darkDancefloor, alt: "Dancers in the haze of the main room", category: "dancefloor", aspect: "3 / 4" },
  { id: "g17", src: IMAGES.neonSign, alt: "Neon sign reading 'you are what you listen to'", category: "lounge", aspect: "4 / 3" },
  { id: "g18", src: IMAGES.stageGold, alt: "Golden stage light over the crowd", category: "booth", aspect: "4 / 5" },
  { id: "g19", src: IMAGES.friendsToast, alt: "Guests toasting with Champagne", category: "lounge", aspect: "1 / 1" },
  { id: "g20", src: IMAGES.concertHearts, alt: "Crowd making heart shapes toward the stage", category: "dancefloor", aspect: "4 / 3" },
  { id: "g21", src: unsplash("1506157786151-b8491531f063"), alt: "Purple stage glow with hands in the air", category: "booth", aspect: "3 / 4" },
  { id: "g22", src: IMAGES.barInterior, alt: "Warm lights over the cocktail bar", category: "lounge", aspect: "4 / 3" },
];

export const GENRES_MARQUEE = ["House", "Techno", "Afro House", "Hip-Hop", "Disco", "Live Sets", "Amapiano", "Melodic Techno"];
