import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { font, text } from "../src/tokens.js";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const source = readFileSync(join(root, "css", "typography.css"), "utf8");
const roles = Object.fromEntries(
  [...source.matchAll(/@utility t-([\w-]+) \{([^}]*)\}/g)].map(([, name, body]) => [name, body])
);
const prop = (body: string, name: string) => body.match(new RegExp(`${name}: ([^;]+);`))?.[1];

describe("text roles: one per purpose", () => {
  it("has exactly one role for each step of the type scale", () => {
    expect(Object.keys(roles).sort()).toEqual(Object.keys(text).sort());
  });

  it("sizes each role from its own step, never a literal", () => {
    for (const [name, body] of Object.entries(roles)) {
      expect(prop(body, "font-size")).toBe(`var(--text-${name})`);
      expect(prop(body, "font-weight")).toBe(`var(--text-${name}--font-weight)`);
    }
  });

  it("never has two roles that look the same", () => {
    const looks = Object.entries(roles).map(([name, body]) => {
      const step = text[name as keyof typeof text];
      return [
        prop(body, "font-family"),
        step.size,
        step.fontWeight,
        prop(body, "text-transform"),
      ].join(" | ");
    });
    expect(new Set(looks).size).toBe(looks.length);
  });

  it("sets roles in two faces: display for headings and UI, body for reading", () => {
    // mono is for data (dates, ids) through font-mono, never a text role.
    expect(Object.keys(font)).toEqual(["display", "body", "mono"]);
    for (const body of Object.values(roles)) {
      expect(["var(--font-display)", "var(--font-body)"]).toContain(prop(body, "font-family"));
    }
  });

  it("lists every role for Tailwind to emit", () => {
    const listed = source.match(/@source inline\("t-\{([^}]+)\}"\)/)?.[1].split(",") ?? [];
    expect(listed.sort()).toEqual(Object.keys(text).sort());
  });
});
