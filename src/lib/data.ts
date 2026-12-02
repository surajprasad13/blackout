import { cacheLife, cacheTag } from "next/cache";
import type { RowDataPacket } from "mysql2/promise";
import { queryRows } from "./db";
import { toIsoDate } from "./format";
import { EVENT_SEED, MENU_SEED, SERVICE_SEED } from "./seed-data";
import type { ClubEvent, MenuCategory, MenuItem, Service, EventType } from "./types";

// ── Row shapes returned by mysql2 ──────────────────────────────────────

interface MenuRow extends RowDataPacket {
  id: number;
  name: string;
  description: string;
  category: MenuCategory;
  price: string;
  price_unit: string | null;
  image_url: string;
  tags: string[] | string | null;
  is_veg: number;
  is_alcoholic: number;
  is_featured: number;
}

interface EventRow extends RowDataPacket {
  id: number;
  slug: string;
  title: string;
  headliner: string;
  genre: string;
  event_type: EventType;
  event_date: string;
  start_time: string;
  end_time: string;
  description: string;
  image_url: string;
  cover_charge: string;
  is_featured: number;
}

interface ServiceRow extends RowDataPacket {
  id: number;
  slug: string;
  title: string;
  tagline: string;
  description: string;
  features: string[] | string | null;
  starting_price: string | null;
  price_note: string;
  image_url: string;
  icon: string;
}

/** mysql2 parses JSON columns automatically, but some MariaDB setups return strings. */
function toStringArray(value: string[] | string | null): string[] {
  if (Array.isArray(value)) return value.map(String);
  if (typeof value === "string" && value.trim()) {
    try {
      const parsed: unknown = JSON.parse(value);
      return Array.isArray(parsed) ? parsed.map(String) : [];
    } catch {
      return value.split(",").map((s) => s.trim()).filter(Boolean);
    }
  }
  return [];
}

const hhmm = (time: string) => time.slice(0, 5);

// ── Fallback content (used until MySQL is connected) ───────────────────

function fallbackMenu(): MenuItem[] {
  return MENU_SEED.map((item, index) => ({
    id: index + 1,
    name: item.name,
    description: item.description,
    category: item.category,
    price: item.price,
    priceUnit: item.priceUnit,
    imageUrl: item.image,
    tags: item.tags,
    isVeg: item.isVeg,
    isAlcoholic: item.isAlcoholic,
    isFeatured: item.isFeatured,
  }));
}

/** Same rule as schema.sql: the next Friday on or after today. */
function nextFriday(from: Date): Date {
  const date = new Date(from.getFullYear(), from.getMonth(), from.getDate());
  const daysUntilFriday = (5 - date.getDay() + 7) % 7;
  date.setDate(date.getDate() + daysUntilFriday);
  return date;
}

function fallbackEvents(): ClubEvent[] {
  const friday = nextFriday(new Date());
  return EVENT_SEED.map((event, index) => {
    const date = new Date(friday);
    date.setDate(friday.getDate() + event.week * 7 + event.dayOffset);
    return {
      id: index + 1,
      slug: event.slug,
      title: event.title,
      headliner: event.headliner,
      genre: event.genre,
      eventType: event.eventType,
      eventDate: toIsoDate(date),
      startTime: event.startTime,
      endTime: event.endTime,
      description: event.description,
      imageUrl: event.image,
      coverCharge: event.coverCharge,
      isFeatured: event.isFeatured,
    };
  }).sort((a, b) => a.eventDate.localeCompare(b.eventDate) || a.startTime.localeCompare(b.startTime));
}

function fallbackServices(): Service[] {
  return SERVICE_SEED.map((service, index) => ({
    id: index + 1,
    slug: service.slug,
    title: service.title,
    tagline: service.tagline,
    description: service.description,
    features: service.features,
    startingPrice: service.startingPrice,
    priceNote: service.priceNote,
    imageUrl: service.image,
    icon: service.icon,
  }));
}

// ── Public data API (cached; refreshed every few minutes) ──────────────

export async function getMenuItems(): Promise<MenuItem[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag("menu");

  const rows = await queryRows<MenuRow>(
    `SELECT id, name, description, category, price, price_unit, image_url, tags,
            is_veg, is_alcoholic, is_featured
       FROM menu_items
      WHERE is_available = ?
      ORDER BY FIELD(category, 'cocktails', 'mocktails', 'spirits', 'champagne', 'bites'), sort_order, id`,
    [1],
  );
  if (!rows) return fallbackMenu();

  return rows.map((row) => ({
    id: row.id,
    name: row.name,
    description: row.description,
    category: row.category,
    price: Number(row.price),
    priceUnit: row.price_unit,
    imageUrl: row.image_url,
    tags: toStringArray(row.tags),
    isVeg: Boolean(row.is_veg),
    isAlcoholic: Boolean(row.is_alcoholic),
    isFeatured: Boolean(row.is_featured),
  }));
}

export async function getUpcomingEvents(): Promise<ClubEvent[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag("events");

  const rows = await queryRows<EventRow>(
    `SELECT id, slug, title, headliner, genre, event_type, event_date, start_time, end_time,
            description, image_url, cover_charge, is_featured
       FROM events
      WHERE event_date >= CURDATE() AND is_published = ?
      ORDER BY event_date, start_time
      LIMIT 60`,
    [1],
  );
  if (!rows) return fallbackEvents();

  return rows.map((row) => ({
    id: row.id,
    slug: row.slug,
    title: row.title,
    headliner: row.headliner,
    genre: row.genre,
    eventType: row.event_type,
    eventDate: row.event_date.slice(0, 10),
    startTime: hhmm(row.start_time),
    endTime: hhmm(row.end_time),
    description: row.description,
    imageUrl: row.image_url,
    coverCharge: Number(row.cover_charge),
    isFeatured: Boolean(row.is_featured),
  }));
}

export async function getServices(): Promise<Service[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag("services");

  const rows = await queryRows<ServiceRow>(
    `SELECT id, slug, title, tagline, description, features, starting_price, price_note, image_url, icon
       FROM services
      WHERE is_active = ?
      ORDER BY sort_order, id`,
    [1],
  );
  if (!rows) return fallbackServices();

  return rows.map((row) => ({
    id: row.id,
    slug: row.slug,
    title: row.title,
    tagline: row.tagline,
    description: row.description,
    features: toStringArray(row.features),
    startingPrice: row.starting_price === null ? null : Number(row.starting_price),
    priceNote: row.price_note,
    imageUrl: row.image_url,
    icon: row.icon,
  }));
}
