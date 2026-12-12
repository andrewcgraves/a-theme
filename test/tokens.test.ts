import { describe, expect, it } from "vitest";
import { color, colorAlias, colorValue, cssVar, readColor } from "../src/index.js";
import * as recipes from "../src/recipes.js";

function luminance(hex: string): number {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrast(a: string, b: string): number {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

describe("colour contrast on white (WCAG 2.1)", () => {
  it.each(["ink", "ink-true", "ink-muted", "error", "slate"] as const)(
    "%s is readable as body text (4.5:1)",
    (name) => {
      expect(contrast(color[name], color.white)).toBeGreaterThanOrEqual(4.5);
    }
  );

  it("ink-muted stays readable on the surface grey", () => {
    expect(contrast(color["ink-muted"], color.surface)).toBeGreaterThanOrEqual(4.5);
  });

  it("white text on the error fill is readable (hover on a destructive button)", () => {
    expect(contrast(color.white, color.error)).toBeGreaterThanOrEqual(4.5);
  });

  it("the primary fill is ink", () => {
    expect(colorValue("primary")).toBe(color.ink);
  });

  it("coral is enough for focus rings, rules and icons (3:1) but not for text", () => {
    const ratio = contrast(color.coral, color.white);
    expect(ratio).toBeGreaterThanOrEqual(3);
    expect(ratio).toBeLessThan(4.5);
  });
});

describe("recipes", () => {
  const strings: string[] = Object.values(recipes);

  it("never put white text on solid coral", () => {
    for (const s of strings) {
      const classes = s.split(/\s+/);
      expect(classes.includes("bg-coral") && classes.includes("text-white")).toBe(false);
    }
  });

  it("never turn text coral", () => {
    for (const s of strings) expect(s).not.toMatch(/(^|\s|:)text-coral\b/);
  });

  // Status and state stay in the theme's own colours: no colour of their own
  // for scheduled, held or anything else.
  it("use only theme colours", () => {
    const themeColours = [...Object.keys(color), ...Object.keys(colorAlias)];
    const notColours = /^(\d+|none|transparent|current|dashed|solid|dotted)$/;
    const colourUtility =
      /^(?:bg|text|border|ring|inset-ring|outline|decoration|accent|fill|stroke)-(.+?)(?:\/\d+)?$/;
    for (const s of strings) {
      for (const cls of s.split(/\s+/)) {
        const utility = cls.split(":").at(-1) ?? "";
        const value = utility.match(colourUtility)?.[1];
        if (!value || notColours.test(value) || value.startsWith("(")) continue;
        expect(themeColours, `${cls} is not a theme colour`).toContain(value);
      }
    }
  });
});

describe("runtime helpers", () => {
  it("cssVar points at the CSS variable", () => {
    expect(cssVar("coral")).toBe("var(--color-coral)");
  });

  it("colorValue resolves aliases to the colour they point at", () => {
    expect(colorValue("focus")).toBe(color.coral);
  });

  it("readColor falls back to the library value outside a browser", () => {
    expect(readColor("ink")).toBe(color.ink);
  });
});
