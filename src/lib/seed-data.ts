/**
 * Seed content for BlackoutClub.
 *
 * This file is the single source for:
 *  - database/schema.sql INSERT statements, and
 *  - the fallback content the site shows while MySQL is not connected yet.
 *
 * Keep it free of runtime imports so it can be read by build scripts.
 */
import type { MenuCategory, EventType } from "./types";

const u = (id: string) => `https://images.unsplash.com/photo-${id}`;

export interface MenuSeed {
  name: string;
  description: string;
  category: MenuCategory;
  price: number;
  priceUnit: string | null;
  image: string;
  tags: string[];
  isVeg: boolean;
  isAlcoholic: boolean;
  isFeatured: boolean;
}

export interface EventSeed {
  slug: string;
  title: string;
  headliner: string;
  genre: string;
  eventType: EventType;
  /** Weeks after the next upcoming Friday. */
  week: number;
  /** Days after that week's Friday: 0 = Fri, 1 = Sat, 2 = Sun, 6 = Thu. */
  dayOffset: number;
  startTime: string;
  endTime: string;
  description: string;
  image: string;
  coverCharge: number;
  isFeatured: boolean;
}

export interface ServiceSeed {
  slug: string;
  title: string;
  tagline: string;
  description: string;
  features: string[];
  startingPrice: number | null;
  priceNote: string;
  image: string;
  icon: string;
}

export const MENU_SEED: MenuSeed[] = [
  // ── Signature cocktails ──────────────────────────────────────────────
  {
    name: "Blackout Old Fashioned",
    description: "Hickory-smoked bourbon, black walnut bitters, demerara and a flamed orange peel, served under a glass cloche.",
    category: "cocktails", price: 22, priceUnit: null, image: u("1514362545857-3bc16c4c7d1b"),
    tags: ["Signature", "Smoked"], isVeg: true, isAlcoholic: true, isFeatured: true,
  },
  {
    name: "Crimson Velvet",
    description: "London dry gin, hibiscus cordial, muddled raspberry and lemon, finished with dried citrus and rose dust.",
    category: "cocktails", price: 19, priceUnit: null, image: u("1536935338788-846bb9981813"),
    tags: ["Signature"], isVeg: true, isAlcoholic: true, isFeatured: true,
  },
  {
    name: "Golden Hour Martini",
    description: "Vanilla vodka, passion fruit, lime and a chilled sidecar of prosecco to pour in yourself.",
    category: "cocktails", price: 19, priceUnit: null, image: u("1587223962930-cb7f31384c19"),
    tags: ["Bestseller"], isVeg: true, isAlcoholic: true, isFeatured: true,
  },
  {
    name: "Midnight Mule",
    description: "Small-batch vodka, house ginger beer, black lime and fresh mint in a frosted copper mug.",
    category: "cocktails", price: 17, priceUnit: null, image: u("1470338745628-171cf53de3a8"),
    tags: ["Classic Twist"], isVeg: true, isAlcoholic: true, isFeatured: false,
  },
  {
    name: "Ember Paloma",
    description: "Blanco tequila, pink grapefruit, charred rosemary and a smoked sea-salt rim.",
    category: "cocktails", price: 18, priceUnit: null, image: u("1609951651556-5334e2706168"),
    tags: ["Bartender's Pick"], isVeg: true, isAlcoholic: true, isFeatured: false,
  },
  {
    name: "Neon Margarita",
    description: "Reposado tequila, jalapeño-infused agave, orange liqueur and lime with a chili-salt rim.",
    category: "cocktails", price: 18, priceUnit: null, image: u("1544145945-f90425340c7e"),
    tags: ["Spicy"], isVeg: true, isAlcoholic: true, isFeatured: false,
  },
  {
    name: "Sunset Spritz",
    description: "Italian bitter aperitivo, blood orange, prosecco and soda over hand-cut ice.",
    category: "cocktails", price: 16, priceUnit: null, image: u("1560512823-829485b8bf24"),
    tags: ["Light & Bright"], isVeg: true, isAlcoholic: true, isFeatured: false,
  },
  {
    name: "Obsidian Dirty Martini",
    description: "Ice-cold vodka or gin, olive brine and dry vermouth with three Castelvetrano olives.",
    category: "cocktails", price: 21, priceUnit: null, image: u("1575023782549-62ca0d244b39"),
    tags: ["Classic"], isVeg: true, isAlcoholic: true, isFeatured: false,
  },
  {
    name: "Gold Rush Sour",
    description: "Bourbon, wildflower honey, lemon and a whisper of saffron, shaken silky and gold.",
    category: "cocktails", price: 18, priceUnit: null, image: u("1541546006121-5c3bc5e8c7b9"),
    tags: ["Signature"], isVeg: true, isAlcoholic: true, isFeatured: false,
  },
  {
    name: "Garden Tonic",
    description: "Botanical gin, cucumber, elderflower and premium tonic with lime and a basil sprig.",
    category: "cocktails", price: 17, priceUnit: null, image: u("1546171753-97d7676e4602"),
    tags: ["Refreshing"], isVeg: true, isAlcoholic: true, isFeatured: false,
  },
  {
    name: "Havana Nights Mojito",
    description: "Aged white rum, lime, raw cane sugar, mint from our rooftop and a splash of soda.",
    category: "cocktails", price: 16, priceUnit: null, image: u("1551538827-9c037cb4f32a"),
    tags: ["Classic"], isVeg: true, isAlcoholic: true, isFeatured: false,
  },
  {
    name: "Long Island After Dark",
    description: "Five white spirits, triple sec, fresh sour and a cola float. Built for the peak-time set.",
    category: "cocktails", price: 20, priceUnit: null, image: u("1556679343-c7306c1976bc"),
    tags: ["Strong"], isVeg: true, isAlcoholic: true, isFeatured: false,
  },
  {
    name: "Vesper Noir",
    description: "Gin, vodka and blanc aperitif stirred over ice and served up with a long lemon twist.",
    category: "cocktails", price: 22, priceUnit: null, image: u("1597075687490-8f673c6c17f6"),
    tags: ["Bartender's Pick"], isVeg: true, isAlcoholic: true, isFeatured: false,
  },
  {
    name: "Signature Cocktail Flight",
    description: "Three mini serves of the Blackout Old Fashioned, Crimson Velvet and Golden Hour Martini.",
    category: "cocktails", price: 36, priceUnit: "flight", image: u("1551024709-8f23befc6f87"),
    tags: ["Signature", "To Share"], isVeg: true, isAlcoholic: true, isFeatured: false,
  },

  // ── Mocktails ────────────────────────────────────────────────────────
  {
    name: "Watermelon Cooler",
    description: "Cold-pressed watermelon, lime, mint and a pinch of black salt over crushed ice.",
    category: "mocktails", price: 10, priceUnit: null, image: u("1527661591475-527312dd65f5"),
    tags: ["Zero Proof", "Bestseller"], isVeg: true, isAlcoholic: false, isFeatured: true,
  },
  {
    name: "Mango Chili Fizz",
    description: "Alphonso mango, bird's-eye chili syrup, lime and sparkling water.",
    category: "mocktails", price: 10, priceUnit: null, image: u("1546173159-315724a31696"),
    tags: ["Zero Proof", "Spicy"], isVeg: true, isAlcoholic: false, isFeatured: false,
  },
  {
    name: "Virgin Mojito",
    description: "Lime, mint, cane sugar and soda. All of the freshness, none of the rum.",
    category: "mocktails", price: 9, priceUnit: null, image: u("1513558161293-cdaf765ed2fd"),
    tags: ["Zero Proof", "Classic"], isVeg: true, isAlcoholic: false, isFeatured: false,
  },
  {
    name: "Berry Hibiscus Spritz",
    description: "Hibiscus tea, wild berries, orange and a non-alcoholic sparkling aperitif.",
    category: "mocktails", price: 10, priceUnit: null, image: u("1595981267035-7b04ca84a82d"),
    tags: ["Zero Proof", "Signature"], isVeg: true, isAlcoholic: false, isFeatured: false,
  },
  {
    name: "Citrus Sunrise",
    description: "Fresh orange, pineapple and a pomegranate grenadine sunrise.",
    category: "mocktails", price: 9, priceUnit: null, image: u("1600271886742-f049cd451bba"),
    tags: ["Zero Proof"], isVeg: true, isAlcoholic: false, isFeatured: false,
  },
  {
    name: "Lemongrass Lemonade",
    description: "Lemongrass-ginger syrup, Meyer lemon and sparkling water with a lemon wheel.",
    category: "mocktails", price: 9, priceUnit: null, image: u("1621263764928-df1444c5e859"),
    tags: ["Zero Proof", "Refreshing"], isVeg: true, isAlcoholic: false, isFeatured: false,
  },
  {
    name: "Cucumber Lime Cooler",
    description: "Pressed cucumber, lime, basil and tonic. Clean, crisp and endlessly refreshing.",
    category: "mocktails", price: 9, priceUnit: null, image: u("1556881286-fc6915169721"),
    tags: ["Zero Proof"], isVeg: true, isAlcoholic: false, isFeatured: false,
  },
  {
    name: "Passion Fruit Nojito",
    description: "Passion fruit, vanilla, lime and ginger ale over crushed ice.",
    category: "mocktails", price: 10, priceUnit: null, image: u("1525385133512-2f3bdd039054"),
    tags: ["Zero Proof", "Tropical"], isVeg: true, isAlcoholic: false, isFeatured: false,
  },

  // ── Premium spirits ─────────────────────────────────────────────────
  {
    name: "Highland Single Malt 18 Year",
    description: "Sherry-cask matured single malt with notes of dried fruit, honey and oak. Served neat or with one ice sphere.",
    category: "spirits", price: 32, priceUnit: "60 ml", image: u("1470337458703-46ad1756a187"),
    tags: ["Premium"], isVeg: true, isAlcoholic: true, isFeatured: true,
  },
  {
    name: "Small Batch Kentucky Bourbon",
    description: "High-rye bourbon with caramel, baking spice and a long warm finish.",
    category: "spirits", price: 18, priceUnit: "60 ml", image: u("1525268323446-0505b6fe7778"),
    tags: ["House Favourite"], isVeg: true, isAlcoholic: true, isFeatured: false,
  },
  {
    name: "Añejo Tequila Reserva",
    description: "Highland agave rested three years in American oak: vanilla, cocoa and roasted agave.",
    category: "spirits", price: 24, priceUnit: "60 ml", image: u("1582819509237-d5b75f20ff7a"),
    tags: ["Premium"], isVeg: true, isAlcoholic: true, isFeatured: false,
  },
  {
    name: "Japanese Blended Whisky",
    description: "Delicate and floral with orchard fruit and a soft, smoky finish. Best as a highball.",
    category: "spirits", price: 26, priceUnit: "60 ml", image: u("1543007630-9710e4a00a20"),
    tags: ["Premium"], isVeg: true, isAlcoholic: true, isFeatured: false,
  },
  {
    name: "Caribbean Rum 12 Year",
    description: "Pot-still rum with molasses, banana bread and toasted coconut notes.",
    category: "spirits", price: 20, priceUnit: "60 ml", image: u("1566417713940-fe7c737a9ef2"),
    tags: ["Sipping"], isVeg: true, isAlcoholic: true, isFeatured: false,
  },

  // ── Champagne ───────────────────────────────────────────────────────
  {
    name: "Brut Réserve",
    description: "Crisp Champagne with green apple, brioche and fine persistent bubbles.",
    category: "champagne", price: 24, priceUnit: "glass", image: u("1547595628-c61a29f496f0"),
    tags: ["By the Glass"], isVeg: true, isAlcoholic: true, isFeatured: false,
  },
  {
    name: "Rosé Brut",
    description: "Wild strawberry, pink grapefruit and a creamy mousse. Arrives on ice with the house sparkler.",
    category: "champagne", price: 280, priceUnit: "bottle", image: u("1541532713592-79a0317b6b77"),
    tags: ["Bottle Service"], isVeg: true, isAlcoholic: true, isFeatured: false,
  },
  {
    name: "Prestige Cuvée",
    description: "A vintage prestige cuvée with toasted almond, white peach and remarkable length.",
    category: "champagne", price: 650, priceUnit: "bottle", image: u("1519671482749-fd09be7ccebf"),
    tags: ["Bottle Service", "Premium"], isVeg: true, isAlcoholic: true, isFeatured: true,
  },
  {
    name: "Blanc de Blancs Magnum",
    description: "A 1.5 L magnum of Chardonnay Champagne, delivered with a full sparkler parade.",
    category: "champagne", price: 1200, priceUnit: "magnum", image: u("1485872299829-c673f5194813"),
    tags: ["Sparkler Parade", "To Share"], isVeg: true, isAlcoholic: true, isFeatured: false,
  },

  // ── Bar bites & starters ────────────────────────────────────────────
  {
    name: "Truffle Parmesan Fries",
    description: "Hand-cut fries, white truffle oil, aged parmesan, chives and garlic aioli.",
    category: "bites", price: 14, priceUnit: null, image: u("1573080496219-bb080dd4f877"),
    tags: ["Bestseller"], isVeg: true, isAlcoholic: false, isFeatured: true,
  },
  {
    name: "Tandoori Paneer Tikka",
    description: "Charred cottage cheese, peppers and onion in a smoky tandoori marinade with mint chutney.",
    category: "bites", price: 16, priceUnit: null, image: u("1567188040759-fb8a883dc6d8"),
    tags: ["Chef's Special", "Spicy"], isVeg: true, isAlcoholic: false, isFeatured: false,
  },
  {
    name: "Nashville Hot Wings",
    description: "Crispy wings tossed in cayenne-butter glaze with pickles and buttermilk ranch.",
    category: "bites", price: 18, priceUnit: null, image: u("1567620832903-9fc6debc209f"),
    tags: ["Spicy", "Bestseller"], isVeg: false, isAlcoholic: false, isFeatured: true,
  },
  {
    name: "Wagyu Smash Sliders",
    description: "Two wagyu patties, aged cheddar, caramelised onion and black-garlic mayo on brioche.",
    category: "bites", price: 22, priceUnit: null, image: u("1568901346375-23c9450c58cd"),
    tags: ["Chef's Special"], isVeg: false, isAlcoholic: false, isFeatured: false,
  },
  {
    name: "Crispy Chicken Tenders",
    description: "Buttermilk-brined tenders with a cornflake crust, served with honey mustard.",
    category: "bites", price: 16, priceUnit: null, image: u("1562967914-608f82629710"),
    tags: ["Crowd Pleaser"], isVeg: false, isAlcoholic: false, isFeatured: false,
  },
  {
    name: "Birria Street Tacos",
    description: "Slow-braised beef, Oaxaca cheese, onion and cilantro with a rich consommé for dipping.",
    category: "bites", price: 18, priceUnit: null, image: u("1565299585323-38d6b0865b47"),
    tags: ["Chef's Special"], isVeg: false, isAlcoholic: false, isFeatured: false,
  },
  {
    name: "Avocado & Black Bean Tacos",
    description: "Charred corn tortillas, smashed avocado, black beans, pickled onion and lime crema.",
    category: "bites", price: 15, priceUnit: null, image: u("1551504734-5ee1c4a1479b"),
    tags: ["Fresh"], isVeg: true, isAlcoholic: false, isFeatured: false,
  },
  {
    name: "Truffle Edamame Dumplings",
    description: "Steamed edamame and shiitake dumplings with truffle ponzu.",
    category: "bites", price: 15, priceUnit: null, image: u("1496116218417-1a781b1c416c"),
    tags: ["Signature"], isVeg: true, isAlcoholic: false, isFeatured: false,
  },
  {
    name: "Dim Sum Platter",
    description: "Prawn har gow, chicken siu mai and crispy wontons with chili oil and soy.",
    category: "bites", price: 24, priceUnit: null, image: u("1534422298391-e4f8c172dddb"),
    tags: ["To Share"], isVeg: false, isAlcoholic: false, isFeatured: false,
  },
  {
    name: "Charcoal Chicken Skewers",
    description: "Yakitori-style chicken thigh glazed with tare and grilled over binchotan.",
    category: "bites", price: 17, priceUnit: null, image: u("1599487488170-d11ec9c172f0"),
    tags: ["Grill"], isVeg: false, isAlcoholic: false, isFeatured: false,
  },
  {
    name: "Wild Mushroom Flatbread",
    description: "Stone-baked flatbread with wild mushrooms, mozzarella, rocket and truffle honey.",
    category: "bites", price: 19, priceUnit: null, image: u("1565299624946-b28f40a0ae38"),
    tags: ["To Share"], isVeg: true, isAlcoholic: false, isFeatured: false,
  },
  {
    name: "Smoked BBQ Short Ribs",
    description: "Twelve-hour smoked short ribs, bourbon glaze, pickled jalapeños and charred tomato.",
    category: "bites", price: 28, priceUnit: null, image: u("1544025162-d76694265947"),
    tags: ["Chef's Special"], isVeg: false, isAlcoholic: false, isFeatured: false,
  },
  {
    name: "Lamb Kofta Bites",
    description: "Spiced lamb kofta on whipped feta with pomegranate and fresh herbs.",
    category: "bites", price: 19, priceUnit: null, image: u("1529042410759-befb1204b468"),
    tags: ["Spicy"], isVeg: false, isAlcoholic: false, isFeatured: false,
  },
  {
    name: "Chili Garlic Prawns",
    description: "Tiger prawns in a coconut, chili and garlic sauce with jasmine rice.",
    category: "bites", price: 24, priceUnit: null, image: u("1559847844-5315695dadae"),
    tags: ["Spicy", "Chef's Special"], isVeg: false, isAlcoholic: false, isFeatured: false,
  },
];

export const EVENT_SEED: EventSeed[] = [
  {
    slug: "afterdark-fridays", title: "Afterdark Fridays", headliner: "Nyx Vale", genre: "House",
    eventType: "dj_night", week: 0, dayOffset: 0, startTime: "22:00", endTime: "03:00",
    description: "Our flagship Friday. Rolling, soulful house from resident Nyx Vale across a five-hour journey on the Funktion-One rig.",
    image: u("1470225620780-dba8ba36b745"), coverCharge: 30, isFeatured: true,
  },
  {
    slug: "violet-room-techno", title: "The Violet Room", headliner: "Kairos b2b Mira Sol", genre: "Techno",
    eventType: "dj_night", week: 0, dayOffset: 1, startTime: "22:00", endTime: "03:00",
    description: "A full laser takeover with hypnotic, driving techno. Kairos and Mira Sol go back-to-back from open to close.",
    image: u("1574155376612-bfa4ed8aabfd"), coverCharge: 40, isFeatured: true,
  },
  {
    slug: "sunset-sessions-afro-house", title: "Sunset Sessions", headliner: "Obi Lune", genre: "Afro House",
    eventType: "dj_night", week: 0, dayOffset: 2, startTime: "17:00", endTime: "23:59",
    description: "Sunday golden hour. Percussive Afro house, live sax and spritzes as the sun drops over the Arts District.",
    image: u("1516873240891-4bf014598ab4"), coverCharge: 25, isFeatured: true,
  },
  {
    slug: "velvet-static-live", title: "Velvet Static: Live", headliner: "Velvet Static", genre: "Live",
    eventType: "live", week: 0, dayOffset: 6, startTime: "21:00", endTime: "01:00",
    description: "LA's electro-rock four-piece play a full live set, with an indie dance DJ set after.",
    image: u("1598387993441-a364f854c3e1"), coverCharge: 20, isFeatured: false,
  },
  {
    slug: "crimson-masquerade", title: "Crimson Masquerade", headliner: "Nyx Vale & Sable Dunn", genre: "House",
    eventType: "theme_party", week: 1, dayOffset: 0, startTime: "22:00", endTime: "03:00",
    description: "Masks on and the dress code is red, black or both. Theatrical performers, a crimson light show and a sparkler parade at midnight.",
    image: u("1583244532610-2a234e7c3eca"), coverCharge: 45, isFeatured: true,
  },
  {
    slug: "bass-cathedral", title: "Bass Cathedral", headliner: "Hollow Prism (Live A/V)", genre: "Techno",
    eventType: "dj_night", week: 1, dayOffset: 1, startTime: "22:00", endTime: "03:00",
    description: "An audio-visual live set built for our LED pixel ceiling. Heavy low end, cathedral-scale visuals.",
    image: u("1566737236500-c8ac43014a67"), coverCharge: 40, isFeatured: false,
  },
  {
    slug: "disco-inferno-sunday", title: "Disco Inferno", headliner: "The Mirrorball Collective", genre: "Disco",
    eventType: "theme_party", week: 1, dayOffset: 2, startTime: "17:00", endTime: "23:59",
    description: "Seventies glamour, nu-disco edits, confetti cannons and a glitter bar at the door.",
    image: u("1492684223066-81342ee5ff30"), coverCharge: 25, isFeatured: false,
  },
  {
    slug: "hip-hop-heritage", title: "Hip-Hop Heritage Night", headliner: "DJ Rook & MC Saffron", genre: "Hip-Hop",
    eventType: "dj_night", week: 2, dayOffset: 0, startTime: "22:00", endTime: "03:00",
    description: "Golden-era classics to current heat, live on the decks with MC Saffron hosting.",
    image: u("1516450360452-9312f5e86fc7"), coverCharge: 30, isFeatured: false,
  },
  {
    slug: "gold-rush-all-white", title: "Gold Rush: All-White Party", headliner: "Nyx Vale & Talo", genre: "House",
    eventType: "theme_party", week: 2, dayOffset: 1, startTime: "22:00", endTime: "03:00",
    description: "Dress in white, and we'll handle the gold. Champagne towers, gold confetti drops and a three-hour house set.",
    image: u("1514525253161-7a46d19cd819"), coverCharge: 50, isFeatured: true,
  },
  {
    slug: "midnight-strings-live", title: "Midnight Strings", headliner: "Elena Voss (Electric Violin)", genre: "Live",
    eventType: "live", week: 2, dayOffset: 6, startTime: "21:00", endTime: "01:00",
    description: "Electric violin layered over melodic house: a live crossover show unlike anything else in the city.",
    image: u("1557787163-1635e2efb160"), coverCharge: 25, isFeatured: false,
  },
  {
    slug: "afterdark-deep-edition", title: "Afterdark: Deep Edition", headliner: "Nyx Vale & Talo", genre: "House",
    eventType: "dj_night", week: 3, dayOffset: 0, startTime: "22:00", endTime: "03:00",
    description: "Deeper, darker, longer. An extended all-night-long set with the main room lit only by strobes.",
    image: u("1504680177321-2e6a879aac86"), coverCharge: 30, isFeatured: false,
  },
  {
    slug: "laser-ritual", title: "Laser Ritual", headliner: "Sable Dunn", genre: "Techno",
    eventType: "dj_night", week: 3, dayOffset: 1, startTime: "22:00", endTime: "03:00",
    description: "Thirty-six lasers, one DJ, no phones on the floor. Sable Dunn brings her acclaimed peak-time techno.",
    image: u("1504704911898-68304a7d2807"), coverCharge: 40, isFeatured: false,
  },
  {
    slug: "rhythm-republic", title: "Rhythm Republic", headliner: "Obi Lune & Amara Kai", genre: "Afro House",
    eventType: "dj_night", week: 4, dayOffset: 0, startTime: "22:00", endTime: "03:00",
    description: "Amapiano, Afro house and Afro tech with live percussion until close.",
    image: u("1533174072545-7a4b6ad7a6c3"), coverCharge: 35, isFeatured: false,
  },
  {
    slug: "blackout-anniversary-gala", title: "Blackout Anniversary Gala", headliner: "All Residents + Special Guest", genre: "House",
    eventType: "theme_party", week: 4, dayOffset: 1, startTime: "21:00", endTime: "03:00",
    description: "Black tie, every resident on one line-up, a secret headliner and the biggest production night of our year.",
    image: u("1540039155733-5bb30b53aa14"), coverCharge: 75, isFeatured: true,
  },
];

export const SERVICE_SEED: ServiceSeed[] = [
  {
    slug: "vip-tables",
    title: "VIP Table Reservations",
    tagline: "The best seat in the house, with a view of the booth.",
    description:
      "Raised mezzanine and booth-side tables with a dedicated host, priority entry for your whole party and plush velvet seating overlooking the dancefloor.",
    features: ["Priority entry for your group", "Dedicated host and server", "Booth-side or mezzanine placement", "Complimentary mixers and garnishes"],
    startingPrice: 1500, priceNote: "minimum spend", image: u("1578474846511-04ba529f0b88"), icon: "crown",
  },
  {
    slug: "bottle-service",
    title: "Private Bottle Service",
    tagline: "Premium bottles, delivered with a show.",
    description:
      "Choose from our reserve list of Champagne and premium spirits, delivered to your table with sparklers, LED signage and personal mixology.",
    features: ["Sparkler parade presentation", "Custom LED name boards", "Personal mixologist on request", "Reserve and vintage list"],
    startingPrice: 650, priceNote: "per bottle", image: u("1485872299829-c673f5194813"), icon: "wine",
  },
  {
    slug: "private-events",
    title: "Corporate & Private Events",
    tagline: "Full buyouts and private rooms for 20 to 900 guests.",
    description:
      "Product launches, after-parties, milestone birthdays and brand activations. We handle production, catering, talent and staffing end to end.",
    features: ["Full venue or private room hire", "In-house production and A/V", "Custom menus and open bars", "Dedicated event producer"],
    startingPrice: null, priceNote: "Custom quote", image: u("1511795409834-ef04bbd61622"), icon: "building",
  },
  {
    slug: "guestlist",
    title: "Guestlist Access",
    tagline: "Skip the uncertainty and walk straight to the door.",
    description:
      "Join the guestlist for reduced or free entry before 11 PM on selected nights. Lists close at 6 PM on the day of the event.",
    features: ["Free entry before 11 PM", "Dedicated guestlist lane", "Birthday group perks", "Instant confirmation"],
    startingPrice: 0, priceNote: "Free before 11 PM", image: u("1501386761578-eac5c94b800a"), icon: "ticket",
  },
  {
    slug: "dj-bookings",
    title: "Live DJ Bookings",
    tagline: "Book our residents for your own event.",
    description:
      "Bring the BlackoutClub sound to your private party, wedding or brand event with our residents and touring roster, plus optional sound and lighting packages.",
    features: ["Resident and touring DJs", "Optional sound and light package", "Genre-tailored sets", "Travel available"],
    startingPrice: 1200, priceNote: "per set", image: u("1619983081563-430f63602796"), icon: "disc",
  },
];

/**
 * Sample inquiries for the admin tables. They are entirely synthetic:
 * reserved `.test` email domain and fictional 555-01xx phone numbers.
 */
export const VIP_INQUIRY_SEED = [
  {
    serviceSlug: "vip-tables", fullName: "Sample Guest One", email: "sample.guest1@blackoutclub.test", phone: "+1 213 555 0101",
    week: 0, dayOffset: 1, guests: 8, budget: "$1,500 – $3,000", message: "Birthday celebration, booth-side table if available.", status: "confirmed",
  },
  {
    serviceSlug: "private-events", fullName: "Sample Company Events Team", email: "events@sample-company.test", phone: "+1 213 555 0102",
    week: 3, dayOffset: 6, guests: 150, budget: "$15,000+", message: "Year-end corporate party with a private bar and a DJ until midnight.", status: "new",
  },
  {
    serviceSlug: "bottle-service", fullName: "Sample Guest Two", email: "sample.guest2@blackoutclub.test", phone: "+1 213 555 0103",
    week: 1, dayOffset: 0, guests: 6, budget: "$650 – $1,500", message: "Rosé bottle with a sparkler parade at midnight, please.", status: "contacted",
  },
] as const;

export const CONTACT_MESSAGE_SEED = [
  {
    fullName: "Sample Visitor One", email: "sample.visitor1@blackoutclub.test", subject: "General",
    message: "Is there a coat check on Friday nights?",
  },
  {
    fullName: "Sample Press Desk", email: "press@sample-magazine.test", subject: "Events & Press",
    message: "We'd love to feature the Anniversary Gala. Who should we speak to about media accreditation?",
  },
] as const;
