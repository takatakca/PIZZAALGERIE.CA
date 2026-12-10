/**
 * Canonical customer-facing business record for the Pizza Algérie website.
 *
 * Single source of truth: no component may hardcode the address, phone or social URLs. Values marked `null` are
 * NOT confirmed and must render as a truthful fallback rather than an invented value.
 *
 * Facts come from the Groupe TAKATAK canonical data sheet (Drive, 2026-12-02): phone 450-999-4999, NDG
 * 6280 av. Somerled, Saint-Léonard 5839 rue Jean-Talon E, hours 11:00–23:00 every day. The export keeps the
 * name `pppBusiness` (the application was cloned from pizzaalgerie.ca) but every value is Pizza Algérie's.
 */

import { currentBrandSameAs } from "@/config/external-presence";

export interface GoogleProfileSnapshot {
  rating: number | null;
  reviewCount: number | null;
  priceRange: string | null;
  /** ISO date of the last verified read of the Google listing. */
  lastSyncedAt: string | null;
}

export type DayKey =
  "monday" | "tuesday" | "wednesday" | "thursday" | "friday" | "saturday" | "sunday";

export interface HoursConfig {
  /** null = weekly hours not confirmed yet. Never invent a schedule. */
  weekly: Record<DayKey, { opens: string; closes: string }[]> | null;
  specialHours: Array<{ date: string; opens: string; closes: string }> | null;
  holidayHours: Array<{ date: string; label: string; closed: boolean }> | null;
  temporaryClosure: { from: string; to: string | null; reason: string } | null;
  /** Short status string as last seen on the Google listing. */
  currentStatusNote: string | null;
}

const e164 = "+14509994999";
const DAY_HOURS = [{ opens: "11:00", closes: "23:00" }];

export const WEEKLY_HOURS: Record<DayKey, { opens: string; closes: string }[]> = {
  monday: DAY_HOURS,
  tuesday: DAY_HOURS,
  wednesday: DAY_HOURS,
  thursday: DAY_HOURS,
  friday: DAY_HOURS,
  saturday: DAY_HOURS,
  sunday: DAY_HOURS,
};

export const pppBusiness = {
  brandName: "Pizza Algérie",
  locationName: "Notre-Dame-de-Grâce",
  shortLocationName: "NDG",
  displayName: "Pizza Algérie (Notre-Dame-de-Grâce)",
  neighbourhood: "Notre-Dame-de-Grâce",

  address: {
    line1: "6280 Av. Somerled",
    city: "Montréal",
    province: "QC",
    postalCode: "H3X 2B6",
    country: "Canada",
    get oneLine() {
      return "6280 Av. Somerled, Montréal, QC H3X 2B6";
    },
  },

  phone: {
    display: "(450) 999-4999",
    e164,
    href: `tel:${e164}`,
  },

  email: "pizzaalgerie.ca@gmail.com",

  /** Dedicated AI ordering line — null until provisioned. */
  aiOrderPhone: null as { display: string; e164: string; href: string } | null,

  website: "https://pizzaalgerie.ca/",

  google: {
    fid: null as string | null,
    ludocid: null as string | null,
    /** Google listing of Pizza Algérie: not confirmed yet, so no link is shown. */
    listingUrl: null as string | null,
    reviewsUrl: null as string | null,
    directionsUrl:
      "https://www.google.com/maps/dir/?api=1&destination=" +
      encodeURIComponent("Pizza Algérie, 6280 Av. Somerled, Montréal, QC H3X 2B6"),
    embedUrl:
      "https://www.google.com/maps?q=" +
      encodeURIComponent("Pizza Algérie, 6280 Av. Somerled, Montréal, QC H3X 2B6") +
      "&output=embed",
  },

  /** No Google rating is published for Pizza Algérie here: never show one that was not read live. */
  googleProfile: {
    rating: null,
    reviewCount: null,
    priceRange: null,
    lastSyncedAt: null,
  } as GoogleProfileSnapshot,

  hours: {
    weekly: WEEKLY_HOURS,
    specialHours: null,
    holidayHours: null,
    temporaryClosure: null,
    currentStatusNote: null,
  } satisfies HoursConfig,

  serviceOptions: [
    { id: "pickup", en: "Pickup", fr: "Cueillette" },
    { id: "delivery", en: "Delivery", fr: "Livraison" },
  ],

  /** Pizza Algérie social accounts are not confirmed: null until the owner supplies them. */
  social: {
    instagram: null as string | null,
    facebook: null as string | null,
    x: null as string | null,
    pinterest: null as string | null,
  },

  legacyExternalMenuUrl: null as string | null,
};

/** Only confirmed Pizza Algérie profiles (none are confirmed yet besides the website). */
export const businessSameAs = [pppBusiness.website, ...currentBrandSameAs];

/** Restaurant JSON-LD built only from confirmed fields. */
export function businessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    name: pppBusiness.brandName,
    url: pppBusiness.website,
    telephone: pppBusiness.phone.e164,
    email: pppBusiness.email,
    servesCuisine: ["Pizza", "Pizza combos"],
    address: {
      "@type": "PostalAddress",
      streetAddress: pppBusiness.address.line1,
      addressLocality: pppBusiness.address.city,
      addressRegion: pppBusiness.address.province,
      postalCode: pppBusiness.address.postalCode,
      addressCountry: "CA",
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
        opens: "11:00",
        closes: "23:00",
      },
    ],
    hasMap: pppBusiness.google.directionsUrl,
    sameAs: businessSameAs,
  };
}
