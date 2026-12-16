import { describe, expect, it } from "vitest";
import { DEFAULT_BRAND_ID, KITCHENS, getBrand } from "@/config/brands";
import { kitchenAddress } from "@/lib/brand/facts";
import { brandJsonLd } from "@/lib/brand/schema";

/**
 * 5839 rue Jean-Talon E (Saint-Léonard) has no owner-confirmed postal code: COMPANY-INFORMATION.md (the master
 * file) lists the address without one, so the site never invents it. These tests keep the missing value from
 * leaking out as an empty string, a dangling space or an empty schema.org field.
 */

/** Every `postalCode` found anywhere in a (serialised) JSON-LD tree. */
function postalCodesIn(node: unknown, found: unknown[] = []): unknown[] {
  if (Array.isArray(node)) {
    for (const child of node) postalCodesIn(child, found);
  } else if (node && typeof node === "object") {
    for (const [key, value] of Object.entries(node)) {
      if (key === "postalCode") found.push(value);
      postalCodesIn(value, found);
    }
  }
  return found;
}

describe("a kitchen without an owner-confirmed postal code", () => {
  it("formats its address with no dangling space or separator", () => {
    expect(kitchenAddress(KITCHENS["st-leonard"])).toBe("5839 Rue Jean-Talon E, Montréal, QC");
  });

  it("still prints the postal code of a kitchen that has a confirmed one", () => {
    expect(kitchenAddress(KITCHENS.ndg)).toBe("6280 Av Somerled, Montréal, QC H3X 2B6");
  });

  it("never emits an empty postalCode in the brand JSON-LD, and keeps the confirmed one", () => {
    const serialised = JSON.parse(JSON.stringify(brandJsonLd(getBrand(DEFAULT_BRAND_ID))));
    const codes = postalCodesIn(serialised);
    expect(codes).toContain("H3X 2B6");
    for (const code of codes) {
      expect(typeof code === "string" && code.trim().length > 0, `postalCode=${String(code)}`).toBe(
        true,
      );
    }
    // Exactly one address (NDG) carries a code; Saint-Léonard simply has none.
    expect(codes).toHaveLength(1);
  });
});
