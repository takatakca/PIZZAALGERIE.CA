import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

/**
 * The site is a copy of pppmtl.com rebranded to Pizza Algérie. Visitor-facing copy that still names the original
 * brand's places or marketplaces is a defect: it appears in search results, in shared links and in the support box.
 * The facts below come from config (restaurantLocations, orderingChannels), never from this test file.
 */
describe("inherited copy only names this brand's real places and channels", () => {
  it("the /locations meta description names the two real kitchens and nothing from PPP", async () => {
    const { Route } = await import("@/routes/locations.index");
    const head = await Route.options.head?.({} as never);
    const metas = (head?.meta ?? []) as Array<{ name?: string; content?: string } | undefined>;
    const description = metas.find((m) => m?.name === "description");
    expect(description, "the page declares a description").toBeDefined();
    const text = description?.content ?? "";

    const { restaurantLocations } = await import("@/config/locations");
    for (const l of restaurantLocations) expect(text).toContain(l.neighborhood);
    // Sainte-Catherine E is the original brand's closed address; "Montréal-Nord kitchen" is its history.
    expect(text).not.toMatch(/Sainte-Catherine|Montréal-Nord|original|coming soon/i);
  });

  it("the support search placeholder suggests only a marketplace this brand is listed on", async () => {
    const { orderingChannels } = await import("@/config/external-presence");
    const listed = orderingChannels.map((c) => c.id);
    expect(listed).toEqual(["uber_eats"]);

    const source = readFileSync(
      resolve(__dirname, "../../../components/support/ask-ppp.tsx"),
      "utf8",
    );
    const placeholder = /placeholder=\{t\(([\s\S]*?)\)\}/.exec(source)?.[1] ?? "";
    expect(placeholder, "ask-ppp declares a translated placeholder").not.toBe("");
    expect(placeholder).not.toMatch(/DoorDash|Skip/i);
    expect(placeholder).toMatch(/Uber Eats/);
  });
});
