import { describe, expect, it } from "vitest";

/**
 * Regression: Pizza Algérie lists only the marketplaces confirmed for the brand (Uber Eats). Modules that used to
 * dereference DoorDash / Skip at import time crashed /faq, /support and /track in the browser while the server
 * still answered 200. Importing them must never throw.
 */
describe("single-brand modules load without DoorDash/Skip", () => {
  it("keeps only the confirmed marketplace", async () => {
    const { orderingChannels } = await import("@/config/external-presence");
    expect(orderingChannels.map((c) => c.id)).toEqual(["uber_eats"]);
  });

  it("support data loads and exposes the Uber Eats help URL", async () => {
    const support = await import("@/data/support");
    expect(support.uberEatsHelpUrl).toMatch(/^https:\/\//);
    expect(support.faqEntries.length).toBeGreaterThan(0);
  });

  it("the /track route module loads", async () => {
    const track = await import("@/routes/track");
    expect(track.Route).toBeDefined();
  });

  it("the /faq and /support route modules load", async () => {
    expect((await import("@/routes/faq")).Route).toBeDefined();
    expect((await import("@/routes/support.index")).Route).toBeDefined();
  });
});
