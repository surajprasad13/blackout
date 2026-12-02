# BlackoutClub

A luxury nightclub website built with Next.js 16 (App Router, Cache Components), Tailwind CSS v4, Motion (Framer Motion) and MySQL via `mysql2/promise`.

## Pages

| Route       | What's there                                                                                     |
| ----------- | ------------------------------------------------------------------------------------------------ |
| `/`         | Scroll-driven portal hero, "A Night at Blackout" story, weekend highlights, VIP preview, sound & light, signature drinks, testimonials, gallery teaser |
| `/about`    | Club story, Funktion-One sound system, lighting rig, house rules, dress code                      |
| `/services` | VIP tables, bottle service, private/corporate events, guestlist, DJ bookings + reservation form   |
| `/events`   | Upcoming lineup with genre and date tabs                                                          |
| `/menu`     | Display-only digital menu: category tabs, Veg/Non-Veg/Alcoholic/Non-Alcoholic filters, live search |
| `/gallery`  | Masonry photo grid with filters and a swipe/keyboard lightbox                                     |
| `/contact`  | Address, hours, map embed, contact form, social links                                             |

## Getting started

```bash
npm install
cp .env.example .env      # then set DATABASE_URL
npm run dev
```

The site runs without a database: until `DATABASE_URL` is set and reachable, pages show the built-in seed content from `src/lib/seed-data.ts`, and the forms tell visitors to call or email instead of saving.

## Database setup

1. Create the database (skip this on managed hosts that create it for you):

   ```bash
   mysql -u root -p -e "CREATE DATABASE IF NOT EXISTS blackoutclub CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci"
   ```

2. Load the schema and seed data:

   ```bash
   mysql -u root -p blackoutclub < database/schema.sql
   ```

   Event dates are generated relative to the import day (starting from the next Friday), so the lineup is always upcoming. Re-running the file drops and recreates all tables.

3. Set the connection string in `.env`:

   ```dotenv
   DATABASE_URL="mysql://USER:PASSWORD@HOST:3306/blackoutclub"
   DATABASE_SSL="false"   # "true" for hosts that require TLS
   ```

### Tables

- `menu_items`: drinks and food shown on `/menu` (`is_available = 0` hides an item)
- `events`: lineup shown on `/events` and the homepage (`is_published = 0` hides an event)
- `services`: VIP experiences shown on `/services` (`is_active = 0` hides a service)
- `vip_inquiries`: written by the reservation form
- `contact_messages`: written by the contact form

All queries use parameterized `?` placeholders through a shared connection pool (`src/lib/db.ts`). Reads are cached with `'use cache'` and refresh every minute, so database edits appear on the site within about a minute.

## Project structure

```text
database/schema.sql        CREATE TABLE + seed INSERTs
src/app/                   Routes (one folder per page)
src/components/            UI, grouped by feature (home, events, menu, gallery, forms, layout, ui)
src/lib/db.ts              mysql2 pool + safe query helpers (never throw)
src/lib/data.ts            Cached data access with fallback to seed content
src/lib/actions.ts         Server Actions for the two forms (validation + parameterized INSERTs)
src/lib/seed-data.ts       Seed content shared by the fallback and schema.sql
src/lib/site.ts            Club name, address, phone, hours, socials (edit here)
src/lib/image-loader.ts    Serves Unsplash images at the right size from Unsplash's CDN
```

## Using the club's own photos

All photography is currently high-quality Unsplash stock. To use real photos from the club:

1. Put the files in `public/images/` (for example `public/images/dancefloor.jpg`). Use JPG/WebP, at least 2000px wide for full-screen images.
2. Point the keys in `src/lib/images.ts` at them, e.g. `heroCrowd: "/images/dancefloor.jpg"`. Every page that uses that key updates.
3. Menu, event and service photos come from the `image_url` column in MySQL, so update those rows (or `src/lib/seed-data.ts` for the offline fallback).

The two images in the home hero portal are `heroCrowd` (the outer arch) and `neonTunnel` (the room you zoom into). Pick a wide crowd shot for the first and an interior with a strong vanishing point for the second.

## Customising

- Club details (address, phone, email, hours, social links): `src/lib/site.ts`
- Photos used outside the database: `src/lib/images.ts` and `src/lib/content.ts`
- Colours, fonts and animation tokens: `@theme` block in `src/app/globals.css`
