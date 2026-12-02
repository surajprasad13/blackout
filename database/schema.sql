-- ============================================================================
-- BlackoutClub database schema and seed data
-- Target: MySQL 8.0+ (MariaDB 10.5+ also works)
--
-- Usage (the database named in DATABASE_URL must exist first):
--   mysql -u root -p -e "CREATE DATABASE IF NOT EXISTS blackoutclub CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci"
--   mysql -u root -p blackoutclub < database/schema.sql
--
-- On managed hosts (PlanetScale, Aiven, RDS, Railway, etc.) the database is
-- usually created for you: just import this file into it.
-- Event dates and sample inquiries are relative to the day you import this
-- file (starting from the next Friday), so the lineup is always upcoming.
-- Re-running the file drops and recreates every table.
-- ============================================================================

SET NAMES utf8mb4;

DROP TABLE IF EXISTS contact_messages;
DROP TABLE IF EXISTS vip_inquiries;
DROP TABLE IF EXISTS events;
DROP TABLE IF EXISTS services;
DROP TABLE IF EXISTS menu_items;

-- ----------------------------------------------------------------------------
-- Menu items (display-only digital menu; no ordering)
-- ----------------------------------------------------------------------------
CREATE TABLE menu_items (
  id            INT UNSIGNED NOT NULL AUTO_INCREMENT,
  name          VARCHAR(120)  NOT NULL,
  description   VARCHAR(500)  NOT NULL,
  category      ENUM('cocktails', 'mocktails', 'spirits', 'champagne', 'bites') NOT NULL,
  price         DECIMAL(10, 2) NOT NULL,
  price_unit    VARCHAR(30)   NULL COMMENT 'e.g. glass, bottle, 60 ml',
  image_url     VARCHAR(500)  NOT NULL,
  tags          JSON          NOT NULL COMMENT 'Array of labels, e.g. ["Signature","Spicy"]',
  is_veg        TINYINT(1)    NOT NULL DEFAULT 1,
  is_alcoholic  TINYINT(1)    NOT NULL DEFAULT 0,
  is_featured   TINYINT(1)    NOT NULL DEFAULT 0,
  is_available  TINYINT(1)    NOT NULL DEFAULT 1,
  sort_order    INT           NOT NULL DEFAULT 0,
  created_at    TIMESTAMP     NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at    TIMESTAMP     NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  KEY idx_menu_category (category, is_available, sort_order)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ----------------------------------------------------------------------------
-- Events & lineup
-- ----------------------------------------------------------------------------
CREATE TABLE events (
  id            INT UNSIGNED NOT NULL AUTO_INCREMENT,
  slug          VARCHAR(120)  NOT NULL,
  title         VARCHAR(150)  NOT NULL,
  headliner     VARCHAR(150)  NOT NULL,
  genre         VARCHAR(60)   NOT NULL,
  event_type    ENUM('dj_night', 'theme_party', 'live') NOT NULL DEFAULT 'dj_night',
  event_date    DATE          NOT NULL,
  start_time    TIME          NOT NULL,
  end_time      TIME          NOT NULL,
  description   VARCHAR(1000) NOT NULL,
  image_url     VARCHAR(500)  NOT NULL,
  cover_charge  DECIMAL(10, 2) NOT NULL DEFAULT 0,
  is_featured   TINYINT(1)    NOT NULL DEFAULT 0,
  is_published  TINYINT(1)    NOT NULL DEFAULT 1,
  created_at    TIMESTAMP     NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at    TIMESTAMP     NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uq_events_slug_date (slug, event_date),
  KEY idx_events_date (event_date, is_published)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ----------------------------------------------------------------------------
-- Services & VIP experiences
-- ----------------------------------------------------------------------------
CREATE TABLE services (
  id             INT UNSIGNED NOT NULL AUTO_INCREMENT,
  slug           VARCHAR(80)   NOT NULL,
  title          VARCHAR(120)  NOT NULL,
  tagline        VARCHAR(200)  NOT NULL,
  description    VARCHAR(1000) NOT NULL,
  features       JSON          NOT NULL COMMENT 'Array of feature bullet points',
  starting_price DECIMAL(10, 2) NULL COMMENT 'NULL = custom quote',
  price_note     VARCHAR(60)   NOT NULL,
  image_url      VARCHAR(500)  NOT NULL,
  icon           VARCHAR(30)   NOT NULL COMMENT 'crown | wine | building | ticket | disc',
  sort_order     INT           NOT NULL DEFAULT 0,
  is_active      TINYINT(1)    NOT NULL DEFAULT 1,
  created_at     TIMESTAMP     NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at     TIMESTAMP     NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uq_services_slug (slug)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ----------------------------------------------------------------------------
-- VIP / reservation inquiries (written by the Services page form)
-- ----------------------------------------------------------------------------
CREATE TABLE vip_inquiries (
  id            INT UNSIGNED NOT NULL AUTO_INCREMENT,
  service_slug  VARCHAR(80)   NOT NULL,
  full_name     VARCHAR(100)  NOT NULL,
  email         VARCHAR(160)  NOT NULL,
  phone         VARCHAR(20)   NOT NULL,
  event_date    DATE          NOT NULL,
  guests        SMALLINT UNSIGNED NOT NULL,
  budget_range  VARCHAR(40)   NULL,
  message       VARCHAR(1000) NULL,
  status        ENUM('new', 'contacted', 'confirmed', 'declined') NOT NULL DEFAULT 'new',
  created_at    TIMESTAMP     NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  KEY idx_vip_status (status, created_at),
  KEY idx_vip_date (event_date),
  CONSTRAINT fk_vip_service FOREIGN KEY (service_slug) REFERENCES services (slug)
    ON UPDATE CASCADE ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ----------------------------------------------------------------------------
-- Contact messages (written by the Contact page form)
-- ----------------------------------------------------------------------------
CREATE TABLE contact_messages (
  id          INT UNSIGNED NOT NULL AUTO_INCREMENT,
  full_name   VARCHAR(100)  NOT NULL,
  email       VARCHAR(160)  NOT NULL,
  subject     VARCHAR(40)   NOT NULL,
  message     VARCHAR(2000) NOT NULL,
  is_read     TINYINT(1)    NOT NULL DEFAULT 0,
  created_at  TIMESTAMP     NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  KEY idx_contact_read (is_read, created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================================
-- Seed data
-- ============================================================================

-- Next Friday on or after today (WEEKDAY(): Monday = 0 ... Friday = 4).
SET @next_friday := DATE_ADD(CURDATE(), INTERVAL ((4 - WEEKDAY(CURDATE()) + 7) % 7) DAY);

INSERT INTO menu_items
  (name, description, category, price, price_unit, image_url, tags, is_veg, is_alcoholic, is_featured, sort_order)
VALUES
  ('Blackout Old Fashioned', 'Hickory-smoked bourbon, black walnut bitters, demerara and a flamed orange peel, served under a glass cloche.', 'cocktails', 22, NULL, 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b', '["Signature","Smoked"]', 1, 1, 1, 10),
  ('Crimson Velvet', 'London dry gin, hibiscus cordial, muddled raspberry and lemon, finished with dried citrus and rose dust.', 'cocktails', 19, NULL, 'https://images.unsplash.com/photo-1536935338788-846bb9981813', '["Signature"]', 1, 1, 1, 20),
  ('Golden Hour Martini', 'Vanilla vodka, passion fruit, lime and a chilled sidecar of prosecco to pour in yourself.', 'cocktails', 19, NULL, 'https://images.unsplash.com/photo-1587223962930-cb7f31384c19', '["Bestseller"]', 1, 1, 1, 30),
  ('Midnight Mule', 'Small-batch vodka, house ginger beer, black lime and fresh mint in a frosted copper mug.', 'cocktails', 17, NULL, 'https://images.unsplash.com/photo-1470338745628-171cf53de3a8', '["Classic Twist"]', 1, 1, 0, 40),
  ('Ember Paloma', 'Blanco tequila, pink grapefruit, charred rosemary and a smoked sea-salt rim.', 'cocktails', 18, NULL, 'https://images.unsplash.com/photo-1609951651556-5334e2706168', '["Bartender''s Pick"]', 1, 1, 0, 50),
  ('Neon Margarita', 'Reposado tequila, jalapeño-infused agave, orange liqueur and lime with a chili-salt rim.', 'cocktails', 18, NULL, 'https://images.unsplash.com/photo-1544145945-f90425340c7e', '["Spicy"]', 1, 1, 0, 60),
  ('Sunset Spritz', 'Italian bitter aperitivo, blood orange, prosecco and soda over hand-cut ice.', 'cocktails', 16, NULL, 'https://images.unsplash.com/photo-1560512823-829485b8bf24', '["Light & Bright"]', 1, 1, 0, 70),
  ('Obsidian Dirty Martini', 'Ice-cold vodka or gin, olive brine and dry vermouth with three Castelvetrano olives.', 'cocktails', 21, NULL, 'https://images.unsplash.com/photo-1575023782549-62ca0d244b39', '["Classic"]', 1, 1, 0, 80),
  ('Gold Rush Sour', 'Bourbon, wildflower honey, lemon and a whisper of saffron, shaken silky and gold.', 'cocktails', 18, NULL, 'https://images.unsplash.com/photo-1541546006121-5c3bc5e8c7b9', '["Signature"]', 1, 1, 0, 90),
  ('Garden Tonic', 'Botanical gin, cucumber, elderflower and premium tonic with lime and a basil sprig.', 'cocktails', 17, NULL, 'https://images.unsplash.com/photo-1546171753-97d7676e4602', '["Refreshing"]', 1, 1, 0, 100),
  ('Havana Nights Mojito', 'Aged white rum, lime, raw cane sugar, mint from our rooftop and a splash of soda.', 'cocktails', 16, NULL, 'https://images.unsplash.com/photo-1551538827-9c037cb4f32a', '["Classic"]', 1, 1, 0, 110),
  ('Long Island After Dark', 'Five white spirits, triple sec, fresh sour and a cola float. Built for the peak-time set.', 'cocktails', 20, NULL, 'https://images.unsplash.com/photo-1556679343-c7306c1976bc', '["Strong"]', 1, 1, 0, 120),
  ('Vesper Noir', 'Gin, vodka and blanc aperitif stirred over ice and served up with a long lemon twist.', 'cocktails', 22, NULL, 'https://images.unsplash.com/photo-1597075687490-8f673c6c17f6', '["Bartender''s Pick"]', 1, 1, 0, 130),
  ('Signature Cocktail Flight', 'Three mini serves of the Blackout Old Fashioned, Crimson Velvet and Golden Hour Martini.', 'cocktails', 36, 'flight', 'https://images.unsplash.com/photo-1551024709-8f23befc6f87', '["Signature","To Share"]', 1, 1, 0, 140),
  ('Watermelon Cooler', 'Cold-pressed watermelon, lime, mint and a pinch of black salt over crushed ice.', 'mocktails', 10, NULL, 'https://images.unsplash.com/photo-1527661591475-527312dd65f5', '["Zero Proof","Bestseller"]', 1, 0, 1, 10),
  ('Mango Chili Fizz', 'Alphonso mango, bird''s-eye chili syrup, lime and sparkling water.', 'mocktails', 10, NULL, 'https://images.unsplash.com/photo-1546173159-315724a31696', '["Zero Proof","Spicy"]', 1, 0, 0, 20),
  ('Virgin Mojito', 'Lime, mint, cane sugar and soda. All of the freshness, none of the rum.', 'mocktails', 9, NULL, 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd', '["Zero Proof","Classic"]', 1, 0, 0, 30),
  ('Berry Hibiscus Spritz', 'Hibiscus tea, wild berries, orange and a non-alcoholic sparkling aperitif.', 'mocktails', 10, NULL, 'https://images.unsplash.com/photo-1595981267035-7b04ca84a82d', '["Zero Proof","Signature"]', 1, 0, 0, 40),
  ('Citrus Sunrise', 'Fresh orange, pineapple and a pomegranate grenadine sunrise.', 'mocktails', 9, NULL, 'https://images.unsplash.com/photo-1600271886742-f049cd451bba', '["Zero Proof"]', 1, 0, 0, 50),
  ('Lemongrass Lemonade', 'Lemongrass-ginger syrup, Meyer lemon and sparkling water with a lemon wheel.', 'mocktails', 9, NULL, 'https://images.unsplash.com/photo-1621263764928-df1444c5e859', '["Zero Proof","Refreshing"]', 1, 0, 0, 60),
  ('Cucumber Lime Cooler', 'Pressed cucumber, lime, basil and tonic. Clean, crisp and endlessly refreshing.', 'mocktails', 9, NULL, 'https://images.unsplash.com/photo-1556881286-fc6915169721', '["Zero Proof"]', 1, 0, 0, 70),
  ('Passion Fruit Nojito', 'Passion fruit, vanilla, lime and ginger ale over crushed ice.', 'mocktails', 10, NULL, 'https://images.unsplash.com/photo-1525385133512-2f3bdd039054', '["Zero Proof","Tropical"]', 1, 0, 0, 80),
  ('Highland Single Malt 18 Year', 'Sherry-cask matured single malt with notes of dried fruit, honey and oak. Served neat or with one ice sphere.', 'spirits', 32, '60 ml', 'https://images.unsplash.com/photo-1470337458703-46ad1756a187', '["Premium"]', 1, 1, 1, 10),
  ('Small Batch Kentucky Bourbon', 'High-rye bourbon with caramel, baking spice and a long warm finish.', 'spirits', 18, '60 ml', 'https://images.unsplash.com/photo-1525268323446-0505b6fe7778', '["House Favourite"]', 1, 1, 0, 20),
  ('Añejo Tequila Reserva', 'Highland agave rested three years in American oak: vanilla, cocoa and roasted agave.', 'spirits', 24, '60 ml', 'https://images.unsplash.com/photo-1582819509237-d5b75f20ff7a', '["Premium"]', 1, 1, 0, 30),
  ('Japanese Blended Whisky', 'Delicate and floral with orchard fruit and a soft, smoky finish. Best as a highball.', 'spirits', 26, '60 ml', 'https://images.unsplash.com/photo-1543007630-9710e4a00a20', '["Premium"]', 1, 1, 0, 40),
  ('Caribbean Rum 12 Year', 'Pot-still rum with molasses, banana bread and toasted coconut notes.', 'spirits', 20, '60 ml', 'https://images.unsplash.com/photo-1566417713940-fe7c737a9ef2', '["Sipping"]', 1, 1, 0, 50),
  ('Brut Réserve', 'Crisp Champagne with green apple, brioche and fine persistent bubbles.', 'champagne', 24, 'glass', 'https://images.unsplash.com/photo-1547595628-c61a29f496f0', '["By the Glass"]', 1, 1, 0, 10),
  ('Rosé Brut', 'Wild strawberry, pink grapefruit and a creamy mousse. Arrives on ice with the house sparkler.', 'champagne', 280, 'bottle', 'https://images.unsplash.com/photo-1541532713592-79a0317b6b77', '["Bottle Service"]', 1, 1, 0, 20),
  ('Prestige Cuvée', 'A vintage prestige cuvée with toasted almond, white peach and remarkable length.', 'champagne', 650, 'bottle', 'https://images.unsplash.com/photo-1519671482749-fd09be7ccebf', '["Bottle Service","Premium"]', 1, 1, 1, 30),
  ('Blanc de Blancs Magnum', 'A 1.5 L magnum of Chardonnay Champagne, delivered with a full sparkler parade.', 'champagne', 1200, 'magnum', 'https://images.unsplash.com/photo-1485872299829-c673f5194813', '["Sparkler Parade","To Share"]', 1, 1, 0, 40),
  ('Truffle Parmesan Fries', 'Hand-cut fries, white truffle oil, aged parmesan, chives and garlic aioli.', 'bites', 14, NULL, 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877', '["Bestseller"]', 1, 0, 1, 10),
  ('Tandoori Paneer Tikka', 'Charred cottage cheese, peppers and onion in a smoky tandoori marinade with mint chutney.', 'bites', 16, NULL, 'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8', '["Chef''s Special","Spicy"]', 1, 0, 0, 20),
  ('Nashville Hot Wings', 'Crispy wings tossed in cayenne-butter glaze with pickles and buttermilk ranch.', 'bites', 18, NULL, 'https://images.unsplash.com/photo-1567620832903-9fc6debc209f', '["Spicy","Bestseller"]', 0, 0, 1, 30),
  ('Wagyu Smash Sliders', 'Two wagyu patties, aged cheddar, caramelised onion and black-garlic mayo on brioche.', 'bites', 22, NULL, 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd', '["Chef''s Special"]', 0, 0, 0, 40),
  ('Crispy Chicken Tenders', 'Buttermilk-brined tenders with a cornflake crust, served with honey mustard.', 'bites', 16, NULL, 'https://images.unsplash.com/photo-1562967914-608f82629710', '["Crowd Pleaser"]', 0, 0, 0, 50),
  ('Birria Street Tacos', 'Slow-braised beef, Oaxaca cheese, onion and cilantro with a rich consommé for dipping.', 'bites', 18, NULL, 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47', '["Chef''s Special"]', 0, 0, 0, 60),
  ('Avocado & Black Bean Tacos', 'Charred corn tortillas, smashed avocado, black beans, pickled onion and lime crema.', 'bites', 15, NULL, 'https://images.unsplash.com/photo-1551504734-5ee1c4a1479b', '["Fresh"]', 1, 0, 0, 70),
  ('Truffle Edamame Dumplings', 'Steamed edamame and shiitake dumplings with truffle ponzu.', 'bites', 15, NULL, 'https://images.unsplash.com/photo-1496116218417-1a781b1c416c', '["Signature"]', 1, 0, 0, 80),
  ('Dim Sum Platter', 'Prawn har gow, chicken siu mai and crispy wontons with chili oil and soy.', 'bites', 24, NULL, 'https://images.unsplash.com/photo-1534422298391-e4f8c172dddb', '["To Share"]', 0, 0, 0, 90),
  ('Charcoal Chicken Skewers', 'Yakitori-style chicken thigh glazed with tare and grilled over binchotan.', 'bites', 17, NULL, 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0', '["Grill"]', 0, 0, 0, 100),
  ('Wild Mushroom Flatbread', 'Stone-baked flatbread with wild mushrooms, mozzarella, rocket and truffle honey.', 'bites', 19, NULL, 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38', '["To Share"]', 1, 0, 0, 110),
  ('Smoked BBQ Short Ribs', 'Twelve-hour smoked short ribs, bourbon glaze, pickled jalapeños and charred tomato.', 'bites', 28, NULL, 'https://images.unsplash.com/photo-1544025162-d76694265947', '["Chef''s Special"]', 0, 0, 0, 120),
  ('Lamb Kofta Bites', 'Spiced lamb kofta on whipped feta with pomegranate and fresh herbs.', 'bites', 19, NULL, 'https://images.unsplash.com/photo-1529042410759-befb1204b468', '["Spicy"]', 0, 0, 0, 130),
  ('Chili Garlic Prawns', 'Tiger prawns in a coconut, chili and garlic sauce with jasmine rice.', 'bites', 24, NULL, 'https://images.unsplash.com/photo-1559847844-5315695dadae', '["Spicy","Chef''s Special"]', 0, 0, 0, 140);

INSERT INTO events
  (slug, title, headliner, genre, event_type, event_date, start_time, end_time, description, image_url, cover_charge, is_featured)
VALUES
  ('afterdark-fridays', 'Afterdark Fridays', 'Nyx Vale', 'House', 'dj_night', DATE_ADD(@next_friday, INTERVAL 0 DAY), '22:00:00', '03:00:00', 'Our flagship Friday. Rolling, soulful house from resident Nyx Vale across a five-hour journey on the Funktion-One rig.', 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745', 30, 1),
  ('violet-room-techno', 'The Violet Room', 'Kairos b2b Mira Sol', 'Techno', 'dj_night', DATE_ADD(@next_friday, INTERVAL 1 DAY), '22:00:00', '03:00:00', 'A full laser takeover with hypnotic, driving techno. Kairos and Mira Sol go back-to-back from open to close.', 'https://images.unsplash.com/photo-1574155376612-bfa4ed8aabfd', 40, 1),
  ('sunset-sessions-afro-house', 'Sunset Sessions', 'Obi Lune', 'Afro House', 'dj_night', DATE_ADD(@next_friday, INTERVAL 2 DAY), '17:00:00', '23:59:00', 'Sunday golden hour. Percussive Afro house, live sax and spritzes as the sun drops over the Arts District.', 'https://images.unsplash.com/photo-1516873240891-4bf014598ab4', 25, 1),
  ('velvet-static-live', 'Velvet Static: Live', 'Velvet Static', 'Live', 'live', DATE_ADD(@next_friday, INTERVAL 6 DAY), '21:00:00', '01:00:00', 'LA''s electro-rock four-piece play a full live set, with an indie dance DJ set after.', 'https://images.unsplash.com/photo-1598387993441-a364f854c3e1', 20, 0),
  ('crimson-masquerade', 'Crimson Masquerade', 'Nyx Vale & Sable Dunn', 'House', 'theme_party', DATE_ADD(@next_friday, INTERVAL 7 DAY), '22:00:00', '03:00:00', 'Masks on and the dress code is red, black or both. Theatrical performers, a crimson light show and a sparkler parade at midnight.', 'https://images.unsplash.com/photo-1583244532610-2a234e7c3eca', 45, 1),
  ('bass-cathedral', 'Bass Cathedral', 'Hollow Prism (Live A/V)', 'Techno', 'dj_night', DATE_ADD(@next_friday, INTERVAL 8 DAY), '22:00:00', '03:00:00', 'An audio-visual live set built for our LED pixel ceiling. Heavy low end, cathedral-scale visuals.', 'https://images.unsplash.com/photo-1566737236500-c8ac43014a67', 40, 0),
  ('disco-inferno-sunday', 'Disco Inferno', 'The Mirrorball Collective', 'Disco', 'theme_party', DATE_ADD(@next_friday, INTERVAL 9 DAY), '17:00:00', '23:59:00', 'Seventies glamour, nu-disco edits, confetti cannons and a glitter bar at the door.', 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30', 25, 0),
  ('hip-hop-heritage', 'Hip-Hop Heritage Night', 'DJ Rook & MC Saffron', 'Hip-Hop', 'dj_night', DATE_ADD(@next_friday, INTERVAL 14 DAY), '22:00:00', '03:00:00', 'Golden-era classics to current heat, live on the decks with MC Saffron hosting.', 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7', 30, 0),
  ('gold-rush-all-white', 'Gold Rush: All-White Party', 'Nyx Vale & Talo', 'House', 'theme_party', DATE_ADD(@next_friday, INTERVAL 15 DAY), '22:00:00', '03:00:00', 'Dress in white, and we''ll handle the gold. Champagne towers, gold confetti drops and a three-hour house set.', 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819', 50, 1),
  ('midnight-strings-live', 'Midnight Strings', 'Elena Voss (Electric Violin)', 'Live', 'live', DATE_ADD(@next_friday, INTERVAL 20 DAY), '21:00:00', '01:00:00', 'Electric violin layered over melodic house: a live crossover show unlike anything else in the city.', 'https://images.unsplash.com/photo-1557787163-1635e2efb160', 25, 0),
  ('afterdark-deep-edition', 'Afterdark: Deep Edition', 'Nyx Vale & Talo', 'House', 'dj_night', DATE_ADD(@next_friday, INTERVAL 21 DAY), '22:00:00', '03:00:00', 'Deeper, darker, longer. An extended all-night-long set with the main room lit only by strobes.', 'https://images.unsplash.com/photo-1504680177321-2e6a879aac86', 30, 0),
  ('laser-ritual', 'Laser Ritual', 'Sable Dunn', 'Techno', 'dj_night', DATE_ADD(@next_friday, INTERVAL 22 DAY), '22:00:00', '03:00:00', 'Thirty-six lasers, one DJ, no phones on the floor. Sable Dunn brings her acclaimed peak-time techno.', 'https://images.unsplash.com/photo-1504704911898-68304a7d2807', 40, 0),
  ('rhythm-republic', 'Rhythm Republic', 'Obi Lune & Amara Kai', 'Afro House', 'dj_night', DATE_ADD(@next_friday, INTERVAL 28 DAY), '22:00:00', '03:00:00', 'Amapiano, Afro house and Afro tech with live percussion until close.', 'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3', 35, 0),
  ('blackout-anniversary-gala', 'Blackout Anniversary Gala', 'All Residents + Special Guest', 'House', 'theme_party', DATE_ADD(@next_friday, INTERVAL 29 DAY), '21:00:00', '03:00:00', 'Black tie, every resident on one line-up, a secret headliner and the biggest production night of our year.', 'https://images.unsplash.com/photo-1540039155733-5bb30b53aa14', 75, 1);

INSERT INTO services
  (slug, title, tagline, description, features, starting_price, price_note, image_url, icon, sort_order)
VALUES
  ('vip-tables', 'VIP Table Reservations', 'The best seat in the house, with a view of the booth.', 'Raised mezzanine and booth-side tables with a dedicated host, priority entry for your whole party and plush velvet seating overlooking the dancefloor.', '["Priority entry for your group","Dedicated host and server","Booth-side or mezzanine placement","Complimentary mixers and garnishes"]', 1500, 'minimum spend', 'https://images.unsplash.com/photo-1578474846511-04ba529f0b88', 'crown', 10),
  ('bottle-service', 'Private Bottle Service', 'Premium bottles, delivered with a show.', 'Choose from our reserve list of Champagne and premium spirits, delivered to your table with sparklers, LED signage and personal mixology.', '["Sparkler parade presentation","Custom LED name boards","Personal mixologist on request","Reserve and vintage list"]', 650, 'per bottle', 'https://images.unsplash.com/photo-1485872299829-c673f5194813', 'wine', 20),
  ('private-events', 'Corporate & Private Events', 'Full buyouts and private rooms for 20 to 900 guests.', 'Product launches, after-parties, milestone birthdays and brand activations. We handle production, catering, talent and staffing end to end.', '["Full venue or private room hire","In-house production and A/V","Custom menus and open bars","Dedicated event producer"]', NULL, 'Custom quote', 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622', 'building', 30),
  ('guestlist', 'Guestlist Access', 'Skip the uncertainty and walk straight to the door.', 'Join the guestlist for reduced or free entry before 11 PM on selected nights. Lists close at 6 PM on the day of the event.', '["Free entry before 11 PM","Dedicated guestlist lane","Birthday group perks","Instant confirmation"]', 0, 'Free before 11 PM', 'https://images.unsplash.com/photo-1501386761578-eac5c94b800a', 'ticket', 40),
  ('dj-bookings', 'Live DJ Bookings', 'Book our residents for your own event.', 'Bring the BlackoutClub sound to your private party, wedding or brand event with our residents and touring roster, plus optional sound and lighting packages.', '["Resident and touring DJs","Optional sound and light package","Genre-tailored sets","Travel available"]', 1200, 'per set', 'https://images.unsplash.com/photo-1619983081563-430f63602796', 'disc', 50);

-- Sample inquiries are fully synthetic (reserved .test domains, fictional 555-01xx numbers).
INSERT INTO vip_inquiries
  (service_slug, full_name, email, phone, event_date, guests, budget_range, message, status)
VALUES
  ('vip-tables', 'Sample Guest One', 'sample.guest1@blackoutclub.test', '+1 213 555 0101', DATE_ADD(@next_friday, INTERVAL 1 DAY), 8, '$1,500 – $3,000', 'Birthday celebration, booth-side table if available.', 'confirmed'),
  ('private-events', 'Sample Company Events Team', 'events@sample-company.test', '+1 213 555 0102', DATE_ADD(@next_friday, INTERVAL 27 DAY), 150, '$15,000+', 'Year-end corporate party with a private bar and a DJ until midnight.', 'new'),
  ('bottle-service', 'Sample Guest Two', 'sample.guest2@blackoutclub.test', '+1 213 555 0103', DATE_ADD(@next_friday, INTERVAL 7 DAY), 6, '$650 – $1,500', 'Rosé bottle with a sparkler parade at midnight, please.', 'contacted');

INSERT INTO contact_messages
  (full_name, email, subject, message)
VALUES
  ('Sample Visitor One', 'sample.visitor1@blackoutclub.test', 'General', 'Is there a coat check on Friday nights?'),
  ('Sample Press Desk', 'press@sample-magazine.test', 'Events & Press', 'We''d love to feature the Anniversary Gala. Who should we speak to about media accreditation?');
