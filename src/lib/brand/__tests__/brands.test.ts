import { describe, expect, it } from "vitest";
import {
  BRANDS,
  DEFAULT_BRAND_ID,
  GROUP_PHONE,
  KITCHENS,
  brandDishIds,
  confirmedCloverOrderingUrl,
  getBrand,
  isPreviewHost,
  resolveBrandId,
} from "@/config/brands";
import { brandSeo, itemForClover, llmsTxt } from "@/lib/brand/facts";
import { menuItems } from "@/data/menu";
import { brandJsonLd } from "@/lib/brand/schema";

const brand = getBrand(DEFAULT_BRAND_ID);

describe("Pizza Algérie brand (single-brand clone of the pppmtl.com app)", () => {
  it("fails closed on absent or invalid Clover storefront links", () => {
    for (const raw of [
      undefined,
      "",
      "http://www.clover.com/online-ordering/example",
      "https://www.clover.com.example.invalid/online-ordering/example",
      "https://user@www.clover.com/online-ordering/example",
      "https://www.clover.com/online-ordering/",
      "https://www.clover.com/",
    ]) {
      expect(confirmedCloverOrderingUrl(raw)).toBeNull();
    }
    expect(confirmedCloverOrderingUrl(" https://www.clover.com/online-ordering/example ")).toBe(
      "https://www.clover.com/online-ordering/example",
    );
  });

  it("has exactly one brand: Pizza Algérie", () => {
    expect(BRANDS).toHaveLength(1);
    expect(brand.name).toBe("Pizza Algérie");
    expect(brand.domain).toBe("pizzaalgerie.ca");
  });

  it("resolves every host to Pizza Algérie", () => {
    for (const host of [
      "pizzaalgerie.ca",
      "www.pizzaalgerie.ca",
      "localhost:3000",
      "pppmtl.com",
      null,
    ]) {
      expect(resolveBrandId(host)).toBe("pizzaalgerie");
    }
    expect(isPreviewHost("x.31-220-96-134.sslip.io")).toBe(true);
    expect(isPreviewHost("pizzaalgerie.ca")).toBe(false);
  });

  it("uses the group phone 450-999-4999 everywhere", () => {
    expect(GROUP_PHONE.display).toBe("(450) 999-4999");
    expect(GROUP_PHONE.e164).toBe("+14509994999");
  });

  it("has the two real addresses and the 11 h – 23 h hours", () => {
    expect(KITCHENS.ndg.street).toMatch(/6280/);
    expect(KITCHENS["st-leonard"].street).toMatch(/5839/);
    for (const k of Object.values(KITCHENS)) {
      expect(k.hours?.opens).toBe("11:00");
      expect(k.hours?.closes).toBe("23:00");
    }
  });

  it("shows only dishes that exist on the Clover menu and sells exactly those on the site", () => {
    const ids = brandDishIds(brand);
    expect(ids.length).toBe(10);
    for (const id of ids) expect(itemForClover(id), id).toBeDefined();
    const sold = new Set(menuItems.map((i) => i.cloverItemId));
    for (const id of ids) expect(sold.has(id), id).toBe(true);
    expect(menuItems.length).toBe(10);
  });

  it("never says PPP or boisson in the brand's visible facts", () => {
    const text = [
      JSON.stringify(brandSeo(brand)),
      llmsTxt(brand),
      JSON.stringify(brandJsonLd(brand)),
    ].join("\n");
    expect(text).not.toMatch(/\bPPP\b|pppmtl|boisson|hochelaga|24\s?\/\s?7/i);
    expect(text).toContain("Pizza Algérie");
    expect(text).toContain("999-4999");
  });
});
