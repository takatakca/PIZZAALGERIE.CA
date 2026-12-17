/**
 * Registry of the external destinations of Pizza Algérie.
 *
 * Canonical business truth (address / phone / brand) lives in `src/config/business.ts`. Nothing here may override
 * it: marketplaces and directories are links, never authority. Only destinations confirmed for Pizza Algérie are
 * listed; everything else is `null` (never invented, never borrowed from another brand).
 */

import { BRANDS, orderLinkUrl } from "@/config/brands";

export type OrderingProvider = "direct" | "uber_eats" | "doordash" | "skip";
export type SocialProvider = "facebook" | "instagram" | "tiktok" | "x" | "google";

export interface OrderingChannelConfig {
  id: Exclude<OrderingProvider, "direct">;
  name: string;
  /** The restaurant's storefront on that marketplace — where an order is placed. */
  orderingUrl: string;
  /** That marketplace's own help/support destination — never the storefront. */
  supportUrl: string;
  /** Where a placed order can be tracked on that marketplace, if different from supportUrl. */
  trackingUrl: string;
  /** Local brand asset. null renders the branded-text fallback card. */
  logo: string | null;
  labelEn: string;
  labelFr: string;
}

const brand = BRANDS[0]!;
const uberLink = brand.kitchens
  .flatMap((k) => k.orderLinks)
  .find((l) => l.platform === "ubereats" && l.live);

/** Only the Pizza Algérie store that is live today (Uber Eats). */
export const orderingChannels: OrderingChannelConfig[] = uberLink
  ? [
      {
        id: "uber_eats",
        name: "Uber Eats",
        orderingUrl: orderLinkUrl(uberLink, "en"),
        supportUrl: "https://help.uber.com/ubereats",
        trackingUrl: "https://www.ubereats.com/orders",
        logo: "/brands/uber-eats.svg",
        labelEn: "Order on Uber Eats",
        labelFr: "Commander sur Uber Eats",
      },
    ]
  : [];

export const externalPresence = {
  ordering: {
    direct: null as string | null,
    uberEats: (orderingChannels[0]?.orderingUrl ?? null) as string | null,
    doorDash: null as string | null,
    skip: null as string | null,
  },
  social: {
    facebook: null as string | null,
    facebookNdg: null as string | null,
    instagram: null as string | null,
    tiktok: null as string | null,
    x: null as string | null,
  },
  discovery: {
    google: null as string | null,
    birdeye: null as string | null,
    restoEnLigne: null as string | null,
  },
  legacy: {} as Record<string, string>,
};

/** Brand social profiles safe to publish in structured data: none confirmed yet. */
export const currentBrandSameAs: string[] = [
  ...(externalPresence.ordering.uberEats ? [externalPresence.ordering.uberEats] : []),
];
