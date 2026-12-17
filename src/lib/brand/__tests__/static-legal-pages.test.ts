import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

/**
 * /privacy.html and /data-deletion.html are static files served from public/ (outside the React app), so they do not
 * get the app's <head>. Without their own <link rel="icon"> every browser asks for /favicon.ico, which does not exist,
 * and logs a 404 in the console on the two legal pages.
 */
const PUBLIC = join(process.cwd(), "public");
const ICON = "/icons/pizza-algerie-mark.svg";

describe.each(["privacy.html", "data-deletion.html"])("static legal page %s", (file) => {
  const html = readFileSync(join(PUBLIC, file), "utf8");

  it("declares the Pizza Algérie icon so the browser never requests /favicon.ico", () => {
    expect(html).toMatch(
      new RegExp(`<link[^>]*rel="icon"[^>]*href="${ICON.replace(/\./g, "\\.")}"`),
    );
    expect(existsSync(join(PUBLIC, ICON))).toBe(true);
  });

  it("is branded Pizza Algérie and carries no other franchise's name", () => {
    expect(html).toContain("Pizza Algérie");
    expect(html).not.toMatch(/\bPPP\b|pppmtl|boisson|hochelaga/i);
  });
});
