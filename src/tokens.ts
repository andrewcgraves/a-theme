/**
 * The single source of truth for the theme. `pnpm build` turns this file into
 * dist/theme.css (Tailwind 4), dist/tokens.css (plain CSS variables) and
 * dist/tokens.json. Change a value here, rebuild, and commit dist with it.
 *
 * Values come from andrewcgraves.com (styles/globals.css) as the foundation,
 * with the additions Sparks Effect made in website/src/theme.css.
 */

export const color = {
  // Ink: text and solid fills, darkest to lightest.
  ink: "#121212",
  "ink-true": "#000000",
  "ink-muted": "#4a4a4f",
  // Decorative only (disabled marks, hairlines): 2:1 on white, too light for text.
  "ink-faint": "#b8b8be",

  // Surfaces and lines.
  white: "#ffffff",
  surface: "#f4f4f5",
  border: "#e5e5e5",
  placeholder: "#d9d9d9",

  // Brand. Coral on white is 3.4:1: fine for focus rings, rules, icons and
  // fills under ink text, too low for body-size coral text or white on coral.
  coral: "#e1665b",
  apricot: "#ef9261",
  slate: "#1e293b",

  // Status.
  error: "#c2453b",
} as const;

/** Semantic aliases. In CSS these point at the colour variable, not a copy of it. */
export const colorAlias = {
  focus: "coral",
  accent: "coral",
} as const satisfies Record<string, keyof typeof color>;

export const font = {
  display: `"Inter Variable", "Inter", system-ui, -apple-system, "Helvetica Neue", Arial, sans-serif`,
  body: `"Open Sans Variable", "Open Sans", system-ui, -apple-system, "Helvetica Neue", Arial, sans-serif`,
} as const;

type TextStep = {
  size: string;
  lineHeight?: string;
  letterSpacing?: string;
  fontWeight?: string;
};

/**
 * Tailwind 4 type scale, one step per purpose: each becomes `text-<name>` with
 * its line height, tracking and weight, and css/typography.css turns each into
 * a `t-<name>` role that adds the family. Headings, labels and buttons are set
 * in the display face; reading text in the body face.
 */
export const text = {
  display: {
    size: "clamp(36px, 6vw, 64px)",
    lineHeight: "1",
    letterSpacing: "-0.02em",
    fontWeight: "700",
  },
  heading: { size: "28px", lineHeight: "1.15", letterSpacing: "-0.01em", fontWeight: "700" },
  title: { size: "20px", lineHeight: "1.2", letterSpacing: "-0.01em", fontWeight: "700" },
  subhead: { size: "16px", lineHeight: "1.25", letterSpacing: "-0.01em", fontWeight: "700" },
  lead: { size: "clamp(18px, 1.6vw, 21px)", lineHeight: "1.6", fontWeight: "400" },
  body: { size: "16px", lineHeight: "1.65", fontWeight: "400" },
  small: { size: "14px", lineHeight: "1.5", fontWeight: "400" },
  label: { size: "12px", lineHeight: "1.5", letterSpacing: "0.08em", fontWeight: "600" },
  action: { size: "13px", lineHeight: "1.5", letterSpacing: "0.06em", fontWeight: "700" },
} as const satisfies Record<string, TextStep>;

export const radius = {
  field: "0.25rem",
  box: "0.5rem",
  card: "0.75rem",
  selector: "1rem",
  pill: "9999px",
} as const;

export const shadow = {
  panel: "0 1px 4px rgb(0 0 0 / 20%)",
  bar: "0 -4px 12px rgb(0 0 0 / 6%)",
} as const;

export const ease = {
  smooth: "cubic-bezier(0.2, 0.8, 0.2, 1)",
} as const;

/** Page layout and focus ring. Plain custom properties on :root, not Tailwind theme keys. */
export const layout = {
  "page-gutter": "clamp(16px, 7vw, 88px)",
  "page-padding": "32px var(--page-gutter) 96px",
  "page-max-width": "1400px",
  "prose-max-width": "680px",
  "header-height": "88px",
  "focus-ring-width": "2px",
  "focus-ring-offset": "3px",
} as const;

export const tokens = { color, colorAlias, font, text, radius, shadow, ease, layout } as const;

export type ColorName = keyof typeof color | keyof typeof colorAlias;
export type TextName = keyof typeof text;
