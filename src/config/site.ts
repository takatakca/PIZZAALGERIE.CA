import { currentOrigin } from "@/lib/brand/current";

/** Pizza Algérie's own address (the default brand). Other brands: `src/config/brands.ts`. */
export const SITE_URL = "https://pizzaalgerie.ca";

/**
 * Absolute URL on the site the visitor is on: the brand picked by the domain (`src/config/brands.ts`), e.g.
 * "/menu" -> "https://pizzaalgerie.ca/menu" on pizzaalgerie.ca.
 */
export function canonicalUrl(path: string): string {
  const origin = currentOrigin();
  if (path === "/" || path === "") return `${origin}/`;
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${origin}${normalized}`;
}
