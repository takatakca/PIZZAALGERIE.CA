import { NDG_LOCATION_ID, restaurantLocations } from "@/config/locations";
import { DEFAULT_BRAND_ID, brandDishIds, getBrand } from "@/config/brands";
import { generatedCategories, generatedItems } from "@/data/catalog.generated";
import { mostOrderedItemIds } from "@/data/collections.generated";
import { withClover } from "@/data/clover/overlay";
import type { ModifierChoice, ModifierGroup } from "@/data/catalog-types";

export type { ModifierChoice, ModifierGroup };

export type { Lang } from "@/i18n/types";
export type OrderMode = "pickup" | "delivery";

export interface MenuCategory {
  id: string;
  slug: string;
  nameEn: string;
  nameFr: string;
  /** Optional Spanish name. Absent = the English name is shown. */
  nameEs?: string;
  descriptionEn: string;
  descriptionFr: string;
  /** Optional Spanish description. Absent = the English description is shown. */
  descriptionEs?: string;
  aliasesEn: string[];
  aliasesFr: string[];
  /** Optional Spanish search aliases; trilingual synonyms also come from food-terms. */
  aliasesEs?: string[];
  image: string;
  sortOrder: number;
}

export interface MenuItem {
  id: string;
  categoryId: string;
  nameEn: string;
  nameFr: string;
  /** Optional Spanish name. Absent = the English name is shown. */
  nameEs?: string;
  descriptionEn: string;
  descriptionFr: string;
  /** Optional Spanish description. Absent = the English description is shown. */
  descriptionEs?: string;
  aliasesEn: string[];
  aliasesFr: string[];
  /** Optional Spanish search aliases; trilingual synonyms also come from food-terms. */
  aliasesEs?: string[];
  image: string;
  /** CAD. null when pricing is configured per location and not confirmed here. */
  price: number | null;
  /** Struck-through reference price when a configured promo is active. */
  compareAtPrice?: number | null;
  isAvailable: boolean;
  badges: Array<"popular" | "new" | "deal">;
  locationIds: string[];
  /** Clover's option groups for this item (min / max and option prices from Clover). */
  modifierGroups?: ModifierGroup[];
  /**
   * The Clover inventory item behind this site slot (`src/config/clover-item-map.ts`); null when the slot has
   * none, and then the item cannot be ordered online.
   */
  cloverItemId?: string | null;
}

export interface Offer {
  id: string;
  titleEn: string;
  titleFr: string;
  descriptionEn: string;
  descriptionFr: string;
  /** Optional Spanish description. Absent = the English description is shown. */
  descriptionEs?: string;
  image: string;
  price: number | null;
  compareAtPrice?: number | null;
  locationIds: string[];
  modes: OrderMode[];
  startsAt: string | null;
  endsAt: string | null;
}

export interface Location {
  id: string;
  slug: string;
  name: string;
  address: string;
  city: string;
  province: string;
  postalCode: string | null;
  phone: string | null;
  /** null when hours are not confirmed for this location. */
  hours: string | null;
  services: string[];
  channels: Array<{ id: string; label: string; kind: "direct" | "marketplace" | "surplus" }>;
  status: "open" | "coming-soon";
  /**
   * Customer handoff destinations. Every value is per-location and configurable;
   * `null` means "not configured yet" and the UI hides the shortcut.
   */
  links: {
    directPickupUrl: string | null;
    directDeliveryUrl: string | null;
    uberEatsUrl: string | null;
    doorDashUrl: string | null;
    skipUrl: string | null;
    tooGoodToGoUrl: string | null;
    phoneOrderNumber: string | null;
  };
}

const NDG = NDG_LOCATION_ID;

/**
 * Pizza Algérie sells the dishes listed in `src/config/brands.ts` (their Clover item ids). The catalog generated
 * for the pizzaalgerie.ca clone holds many more slots; only the ones that map to one of those dishes are shown.
 */
const popularSet = new Set(mostOrderedItemIds);
const dishIds = new Set(brandDishIds(getBrand(DEFAULT_BRAND_ID)));

/**
 * Every site item carries its Clover item's real price, options, photo and availability (`withClover`); the
 * names, categories and placement stay the site's own.
 */
export const menuItems: MenuItem[] = generatedItems
  .map((generated) => withClover(generated))
  .filter((i) => i.cloverItemId !== null && dishIds.has(i.cloverItemId))
  .map((i) => ({
    ...i,
    badges: [
      ...(popularSet.has(i.id) ? (["popular"] as const) : []),
      ...(i.compareAtPrice ? (["deal"] as const) : []),
    ] as MenuItem["badges"],
    locationIds: [NDG],
  }));

const usedCategoryIds = new Set(menuItems.map((i) => i.categoryId));
export const categories: MenuCategory[] = generatedCategories
  .filter((c) => usedCategoryIds.has(c.id))
  .map((c) => ({ ...c }));

/**
 * No promotion is running: /offers shows its honest empty state ("0 items", same as pizzaalgerie.ca when nothing is
 * on). Add offers here only when the owner confirms them.
 */
export const offers: Offer[] = [];

/** Both restaurants, from the location registry (config/locations). */
export const locations: Location[] = restaurantLocations.map((l) => ({
  id: l.id,
  slug: l.slug,
  name: l.displayName,
  address: l.address,
  city: l.city,
  province: l.province,
  postalCode: l.postalCode,
  phone: l.phone?.display ?? null,
  hours: null,
  services: ["Pickup", "Delivery"],
  channels: [
    { id: "direct", label: "Pizza Algérie", kind: "direct" as const },
    ...(l.ordering.uberEats
      ? [{ id: "ubereats", label: "Uber Eats", kind: "marketplace" as const }]
      : []),
  ],
  status: "open" as const,
  links: {
    directPickupUrl: null,
    directDeliveryUrl: null,
    uberEatsUrl: l.ordering.uberEats,
    doorDashUrl: l.ordering.doorDash,
    skipUrl: l.ordering.skip,
    tooGoodToGoUrl: null,
    phoneOrderNumber: l.phone?.e164 ?? null,
  },
}));

export function categoryById(id: string) {
  return categories.find((c) => c.id === id);
}

export function itemsInCategory(categoryId: string) {
  return menuItems.filter((i) => i.categoryId === categoryId);
}
