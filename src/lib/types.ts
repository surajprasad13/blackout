export type MenuCategory = "cocktails" | "mocktails" | "spirits" | "champagne" | "bites";

export interface MenuItem {
  id: number;
  name: string;
  description: string;
  category: MenuCategory;
  price: number;
  /** Optional unit shown after the price, e.g. "bottle" or "60 ml". */
  priceUnit: string | null;
  imageUrl: string;
  tags: string[];
  isVeg: boolean;
  isAlcoholic: boolean;
  isFeatured: boolean;
}

export type EventType = "dj_night" | "theme_party" | "live";

export interface ClubEvent {
  id: number;
  slug: string;
  title: string;
  headliner: string;
  genre: string;
  eventType: EventType;
  /** Local calendar date in YYYY-MM-DD format. */
  eventDate: string;
  /** 24h time in HH:MM format. */
  startTime: string;
  endTime: string;
  description: string;
  imageUrl: string;
  coverCharge: number;
  isFeatured: boolean;
}

export interface Service {
  id: number;
  slug: string;
  title: string;
  tagline: string;
  description: string;
  features: string[];
  startingPrice: number | null;
  priceNote: string;
  imageUrl: string;
  icon: string;
}

export interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  category: "dancefloor" | "booth" | "lounge";
  /** CSS aspect ratio used for the masonry tile, e.g. "3 / 4". */
  aspect: string;
}

export interface Testimonial {
  quote: string;
  name: string;
  context: string;
  rating: number;
}
