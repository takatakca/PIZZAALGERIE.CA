/**
 * PIZZA ALGÉRIE — the brand of this site (clone of the pizzaalgerie.ca application, rebranded).
 *
 * The brand block holds the logo mark, name, colours, the home-page words, its own dishes (Clover item ids), its
 * kitchen addresses and its store links on the delivery apps. Everything else (menu, order, checkout, gift cards,
 * account) is the application cloned from pizzaalgerie.ca.
 *
 * Rules (owner's orders):
 * - Every brand is a real restaurant in its kitchen (NDG or Saint-Léonard). Never write "ghost", "virtual" or
 *   "delivery-only".
 * - `dishes` are Clover item ids (`src/config/clover-item-map.ts`). The same lists are in the owner's
 *   `private/google/MENUS_PAR_MARQUE.md`, so the sites and the Google profiles show the same dishes.
 * - An order link is shown only when `live` is true (the store is visible on that app today).
 * - Phone: 450-999-4999 everywhere (GROUP_PHONE), except TripAdvisor (owner's personal cell, not listed here).
 */

export type BrandId = "pizzaalgerie";

export type KitchenId = "ndg" | "st-leonard";

export type BrandIcon =
  | "egg"
  | "burger"
  | "crepe"
  | "pita"
  | "skewer"
  | "shake"
  | "cake"
  | "taco"
  | "pizza"
  | "cone"
  | "drumstick"
  | "cup"
  | "flame";

export type OrderLink =
  | { platform: "doordash"; store: string; live: boolean; note?: string }
  | { platform: "ubereats"; uuid: string; slug: string; live: boolean; note?: string }
  | { platform: "skip"; url: string; live: boolean; note?: string };

export interface Kitchen {
  id: KitchenId;
  labelEn: string;
  labelFr: string;
  area: string;
  street: string;
  city: string;
  region: string;
  postalCode: string;
  /**
   * Every day, 24-hour "HH:MM". `closes` before `opens` = after midnight. null = not approved by the owner yet:
   * never shown, never in schema.org or llms.txt (customers are told to call).
   */
  hours: { opens: string; closes: string } | null;
}

export interface BrandText {
  en: string;
  fr: string;
}

/**
 * A dish the brand sells that is not in Clover yet (so it cannot go in the site's cart). Shown with its real menu
 * price and "call us to order" until it is added to Clover
 * (private/menu/CLOVER_ADD_ITEMS.csv is the import file for the owner).
 */
export interface ExtraItem {
  id: string;
  nameFr: string;
  nameEn: string;
  /** One price, or one per size (e.g. petit / grand). CAD, before taxes. */
  sizes: Array<{ labelFr: string; labelEn: string; price: number }>;
  /** Category to create in Clover. */
  cloverCategory: string;
  /** Where the name and price come from. */
  source: string;
}

export interface BrandRail {
  title: BrandText;
  /** Clover item ids, in display order. */
  items: string[];
  /** Dishes not in Clover yet (shown after the Clover ones, never in the cart). */
  extras?: ExtraItem[];
}

export interface Brand {
  id: BrandId;
  /** Main host, without www (the canonical address). */
  domain: string;
  name: string;
  /** Other names the same restaurant is known by (schema.org alternateName). */
  alternateNames?: string[];
  icon: BrandIcon;
  /** Button colour (white text on it). */
  primary: string;
  /** Light colours for words and the gradient on the dark page. */
  accent: string;
  accent2: string;
  cuisine: { en: string[]; fr: string[] };
  /** Search words for its food (titles, meta, llms.txt, schema keywords), e.g. "shawarma et shish taouk". */
  seoDish: BrandText;
  /** Head term of the page title and H1 (private/marketing/KEYWORDS_MASTER.md §8–9), e.g. "shawarma". */
  titleHead: string;
  /** Its 15 best search words (KEYWORDS_MASTER §8; {G} = its neighbourhood), for schema.org and llms.txt. */
  keywords: string[];
  /** Home-page headline after the name, e.g. ["Craving a", "pita?"]. */
  hook: { en: [string, string]; fr: [string, string] };
  description: BrandText;
  about: { en: string[]; fr: string[] };
  menu: BrandRail[];
  /** Clover item ids shown in the hero composition (first three). */
  heroItems: string[];
  /** googleCid: the Google Maps place id (cid) of that kitchen's verified profile, for schema.org sameAs. */
  kitchens: Array<{ kitchen: KitchenId; orderLinks: OrderLink[]; googleCid?: string }>;
  phone: { display: string; e164: string } | null;
  email: string | null;
}

/**
 * The phone on the Google Business Profiles of the brands (same NAP everywhere), shown until each brand has its own
 * line. Google notes 2026-10-08: (450) 999-4999 on every profile except Café Bolon NDG and Gâteau Montréal NDG.
 */
export const GROUP_PHONE = { display: "(450) 999-4999", e164: "+14509994999" } as const;

/** Only the owner-confirmed Pizza Algérie Clover storefront may be linked. */
export function confirmedCloverOrderingUrl(raw: string | undefined): string | null {
  if (!raw?.trim()) return null;
  try {
    const url = new URL(raw.trim());
    if (url.protocol !== "https:" || url.username || url.password || url.port) return null;
    if (url.hostname !== "www.clover.com" && url.hostname !== "clover.com") return null;
    if (!url.pathname.startsWith("/online-ordering/") || url.pathname === "/online-ordering/") {
      return null;
    }
    return url.href;
  } catch {
    return null;
  }
}

export const CLOVER_ONLINE_ORDERING_URL = confirmedCloverOrderingUrl(
  import.meta.env?.["VITE_CLOVER_ONLINE_ORDERING_URL"] as string | undefined,
);

/**
 * Kitchen facts: canonical copy in the Groupe TAKATAK data sheet ("données canoniques", Drive, 2026-12-02).
 * NDG 6280 av. Somerled and Saint-Léonard 5839 rue Jean-Talon E; hours 11:00–23:00 every day for Pizza Algérie
 * (the 16:00–03:00 exception belongs to PPP NDG only). The old Sainte-Catherine E address is closed: never used.
 */
export const KITCHENS: Record<KitchenId, Kitchen> = {
  ndg: {
    id: "ndg",
    labelEn: "NDG",
    labelFr: "NDG",
    area: "Notre-Dame-de-Grâce",
    street: "6280 Av Somerled",
    city: "Montréal",
    region: "QC",
    postalCode: "H3X 2B6",
    hours: { opens: "11:00", closes: "23:00" },
  },
  "st-leonard": {
    id: "st-leonard",
    labelEn: "Saint-Léonard",
    labelFr: "Saint-Léonard",
    area: "Saint-Léonard",
    street: "5839 Rue Jean-Talon E",
    city: "Montréal",
    region: "QC",
    postalCode: "",
    hours: { opens: "11:00", closes: "23:00" },
  },
};

export const BRANDS: Brand[] = [
  {
    id: "pizzaalgerie",
    domain: "pizzaalgerie.ca",
    name: "Pizza Algérie",
    icon: "pizza",
    primary: "#166534",
    accent: "#ffffff",
    accent2: "#ff6b6b",
    cuisine: { en: ["Pizza", "Pizza combos"], fr: ["Pizza", "Combos pizza"] },
    titleHead: "pizza",
    keywords: [
      "pizza algérie",
      "pizza algérienne",
      "pizza philly steak",
      "combo pizza",
      "pizza et ailes",
      "pizza et pilons",
      "pizza ndg",
      "pain magique",
      "pizza près de moi",
      "philly steak pizza near me",
      "combo pizza ailes ndg",
      "pizza famille",
      "pizza combo near me",
      "pizza livraison ndg",
      "pizza sous-marin combo",
    ],
    seoDish: { fr: "combos pizza et poulet", en: "pizza and chicken combos" },
    hook: { en: ["Craving a", "pizza combo?"], fr: ["Envie d’un", "combo pizza ?"] },
    description: {
      fr: "Pizza Algérie, ce sont des combos pizza avec pilons frits, ailes ou sous-marin, la pizza Philly steak et le pain magique, préparés dans nos cuisines de Notre-Dame-de-Grâce (NDG), au 6280 avenue Somerled, et de Saint-Léonard, au 5839 rue Jean-Talon E, à Montréal.",
      en: "Pizza Algérie makes pizza combos with fried drumsticks, wings or a sub, the Philly steak pizza and magic bread, in our kitchens in Notre-Dame-de-Grâce (NDG), 6280 Somerled Avenue, and Saint-Léonard, 5839 Jean-Talon Street East, Montréal.",
    },
    about: {
      fr: [
        "Les combos : une pizza avec des pilons frits, des ailes ou un sous-marin, frites, salade, sauce et Pepsi, de la bambino à la large. Ou deux pizzas Deluxe moyennes.",
        "À la carte : la pizza Philly steak et le pain magique.",
      ],
      en: [
        "The combos: a pizza with fried drumsticks, wings or a sub, fries, salad, sauce and Pepsi, from bambino to large. Or two medium Deluxe pizzas.",
        "À la carte: the Philly steak pizza and magic bread.",
      ],
    },
    menu: [
      {
        title: { fr: "Combos pizza et poulet", en: "Pizza and chicken combos" },
        items: [
          "5DJ702E4C6GGE",
          "26YJMPP5AB5D0",
          "K594K709BHENC",
          "WSB1KXAEQKEBT",
          "9RRZNJ8HDF1QT",
          "T7RZ6YCXJ1R2A",
        ],
      },
      {
        title: { fr: "Pizza, sous-marin et pain magique", en: "Pizza, sub and magic bread" },
        items: ["F2GA9J2HCS7K6", "6P1030ABY1X7C", "BX2FTMCSA82ZE", "1VVFQB0HF3PFG"],
      },
    ],
    heroItems: ["26YJMPP5AB5D0", "BX2FTMCSA82ZE", "T7RZ6YCXJ1R2A"],
    kitchens: [
      {
        kitchen: "ndg",
        orderLinks: [
          {
            platform: "ubereats",
            uuid: "baa21fb9-e843-4667-895e-1fe7d3dbb0ce",
            slug: "pizza-algerie-montreal",
            live: true,
          },
        ],
      },
      { kitchen: "st-leonard", orderLinks: [] },
    ],
    phone: { display: "(450) 999-4999", e164: "+14509994999" },
    email: "pizzaalgerie.ca@gmail.com",
  },
];

export const DEFAULT_BRAND_ID: BrandId = "pizzaalgerie";

const byId = new Map(BRANDS.map((b) => [b.id, b]));

export function getBrand(id: BrandId): Brand {
  return byId.get(id) ?? (byId.get(DEFAULT_BRAND_ID) as Brand);
}

/**
 * Host → brand. This site serves one brand only: every host (the domain, www, preview, Coolify / sslip hosts,
 * localhost) is Pizza Algérie.
 */
export function resolveBrandId(_rawHost: string | null | undefined): BrandId {
  return DEFAULT_BRAND_ID;
}

/** True on preview hosts (never indexed by search engines). */
export function isPreviewHost(rawHost: string | null | undefined): boolean {
  const host = (rawHost ?? "").toLowerCase().replace(/:\d+$/, "");
  return (
    /\.(sslip|nip)\.io$/.test(host) ||
    host.startsWith("preview.") ||
    host.endsWith(".localhost") ||
    host === "localhost"
  );
}

export function brandOrigin(brand: Brand): string {
  return `https://${brand.domain}`;
}

export function brandPhone(brand: Brand): { display: string; e164: string } {
  return brand.phone ?? GROUP_PHONE;
}

export const PLATFORM_NAMES: Record<OrderLink["platform"], string> = {
  doordash: "DoorDash",
  ubereats: "Uber Eats",
  skip: "SkipTheDishes",
};

/** The store page on the delivery app, in the visitor's language. */
export function orderLinkUrl(link: OrderLink, lang: "en" | "fr" | "es"): string {
  if (link.platform === "doordash") {
    return `https://www.doordash.com/${lang === "fr" ? "fr-CA" : "en-CA"}/store/${link.store}/`;
  }
  if (link.platform === "ubereats") {
    const id = uuidToBase64Url(link.uuid);
    return `https://www.ubereats.com/${lang === "fr" ? "ca-fr" : "ca"}/store/${link.slug}/${id}`;
  }
  return link.url;
}

/** Uber Eats store pages use the store uuid as 16 bytes in base64url (no padding). */
export function uuidToBase64Url(uuid: string): string {
  const hex = uuid.replace(/-/g, "");
  if (!/^[0-9a-f]{32}$/i.test(hex)) throw new Error(`bad uuid ${uuid}`);
  const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_";
  const bytes = (hex.match(/../g) ?? []).map((h) => parseInt(h, 16));
  const at = (i: number) => alphabet.charAt(i);
  let out = "";
  for (let i = 0; i < bytes.length; i += 3) {
    const [a = 0, b = 0, c = 0] = bytes.slice(i, i + 3);
    const n = (a << 16) | (b << 8) | c;
    const left = bytes.length - i;
    out += at((n >> 18) & 63) + at((n >> 12) & 63);
    if (left > 1) out += at((n >> 6) & 63);
    if (left > 2) out += at(n & 63);
  }
  return out;
}

/** Kitchens listed on the site: NDG and Saint-Léonard. */
export function listKitchens(_site: Brand): KitchenId[] {
  return ["ndg", "st-leonard"];
}

/** The kitchen a site shows first: its own brand's first kitchen, if listed. */
export function defaultKitchen(site: Brand, wanted?: KitchenId): KitchenId {
  const options = listKitchens(site);
  if (wanted && options.includes(wanted)) return wanted;
  const own = site.kitchens.map((k) => k.kitchen).find((k) => options.includes(k));
  return own ?? options[0] ?? "ndg";
}

/** Live links of one kitchen. */
export function liveLinks(brand: Brand, kitchen: KitchenId): OrderLink[] {
  return brand.kitchens.find((k) => k.kitchen === kitchen)?.orderLinks.filter((l) => l.live) ?? [];
}

/** Every Clover id the brand shows (rails in order, no duplicates). */
export function brandDishIds(brand: Brand): string[] {
  return [...new Set(brand.menu.flatMap((r) => r.items))];
}

/** "16:30" → "16 h 30" (fr) / "4:30 PM" (en). */
export function formatTime(hhmm: string, lang: "en" | "fr" | "es"): string {
  const [h = 0, m = 0] = hhmm.split(":").map(Number);
  if (lang === "fr") return m ? `${h} h ${String(m).padStart(2, "0")}` : `${h} h`;
  const suffix = h < 12 ? "AM" : "PM";
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return `${h12}:${String(m).padStart(2, "0")} ${suffix}`;
}

/** "11:00–23:00" style range, or null when the kitchen's hours are not approved yet. */
export function hoursRange(kitchen: Kitchen, lang: "en" | "fr" | "es"): string | null {
  if (!kitchen.hours) return null;
  const { opens, closes } = kitchen.hours;
  return lang === "fr"
    ? `${formatTime(opens, "fr")} – ${formatTime(closes, "fr")}`
    : `${formatTime(opens, "en")}–${formatTime(closes, "en")}`;
}

export function hoursText(kitchen: Kitchen, lang: "en" | "fr" | "es"): string {
  if (!kitchen.hours) return lang === "fr" ? "Heures : appelez-nous" : "Hours: please call us";
  const { opens, closes } = kitchen.hours;
  return lang === "fr"
    ? `Tous les jours, de ${formatTime(opens, "fr")} à ${formatTime(closes, "fr")}`
    : `Every day, ${formatTime(opens, "en")} to ${formatTime(closes, "en")}`;
}
