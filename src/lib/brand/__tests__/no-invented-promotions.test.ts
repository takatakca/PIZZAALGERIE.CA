import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";
import { describe, expect, it } from "vitest";

/**
 * Owner rule: never invent a promotion. A discount percentage is a business fact that only the owner (or the real
 * Clover compare-at price) can supply, so no source file may hard-code one such as "20% off" / "20 % de rabais".
 */
const SRC = join(process.cwd(), "src");
const SKIP_DIRS = new Set(["__tests__", "node_modules"]);
const PROMO_PERCENT = /\b\d{1,3}\s?%\s?(off|de\s+rabais|de\s+réduction|d['’]escompte|discount)\b/i;

function sourceFiles(dir: string, out: string[] = []): string[] {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) {
      if (!SKIP_DIRS.has(name)) sourceFiles(path, out);
    } else if (/\.(ts|tsx)$/.test(name) && !name.endsWith(".gen.ts")) {
      out.push(path);
    }
  }
  return out;
}

describe("no invented promotion", () => {
  it("hard-codes no discount percentage in the application source", () => {
    const hits: string[] = [];
    for (const file of sourceFiles(SRC)) {
      readFileSync(file, "utf8")
        .split("\n")
        .forEach((line, i) => {
          if (PROMO_PERCENT.test(line))
            hits.push(`${relative(SRC, file)}:${i + 1}  ${line.trim()}`);
        });
    }
    expect(hits, `invented promotion percentage:\n${hits.join("\n")}`).toEqual([]);
  });
});
