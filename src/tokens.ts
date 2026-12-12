/**
 * The single source of truth for the theme. `pnpm build` turns this file into
 * dist/theme.css (Tailwind 4), dist/tokens.css (plain CSS variables) and
 * dist/tokens.json. Change a value here, rebuild, and commit dist with it.
 *
 * The look is Hairline (v0.2.0): andrewcgraves.com's ink, white, coral, Inter
 * and Open Sans, with grey fills traded for 1px lines, 32px controls and
 * sentence-case labels and buttons. Light only. Sparks Effect's additions
 * (type roles, error and faint ink, shadows, recipes) carry over.
 */

export const color = {
  // Ink: text and solid fills, darkest to lightest.
  ink: "#111113",
  "ink-true": "#000000",
  "ink-muted": "#5b5b63",
  // Placeholders, disabled text and decorative marks only: 2.6:1 on white,
  // too light for text anyone has to read.
  "ink-faint": "#a1a1aa",

  // Grounds and lines. Hairline trades grey fills for 1px lines: `border`
  // separates, `border-strong` outlines a control.
  white: "#ffffff",
  surface: "#fafafa",
  border: "#ececee",
  "border-strong": "#dcdce0",
  placeholder: "#d9d9d9",

  // Brand. Coral on white is 3.4:1: fine for focus rings, rules, icons,
  // underlines and fills under ink text, too low for body-size coral text or
  // white on coral.
  coral: "#e1665b",
  apricot: "#ef9261",
  slate: "#1e293b",

  // Status. The only status colour: meeting states and the like use ink,
  // grey and coral (see the badge recipes), never colours of their own.
  error: "#b8473d",
} as const;

/** Semantic aliases. In CSS these point at the colour variable, not a copy of it. */
export const colorAlias = {
  primary: "ink",
  focus: "coral",
  accent: "coral",
} as const satisfies Record<string, keyof typeof color>;

export const font = {
  display: `"Inter Variable", "Inter", system-ui, -apple-system, "Helvetica Neue", Arial, sans-serif`,
  body: `"Open Sans Variable", "Open Sans", system-ui, -apple-system, "Helvetica Neue", Arial, sans-serif`,
  // Dates, times, ids and counts. The system's monospace, not a self-hosted
  // face: the text roles never use it, only `font-mono` on data.
  mono: `ui-monospace, "SF Mono", Menlo, Consolas, "Liberation Mono", monospace`,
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
    size: "clamp(36px, 5vw, 56px)",
    lineHeight: "1",
    letterSpacing: "-0.035em",
    fontWeight: "600",
  },
  heading: { size: "24px", lineHeight: "1.2", letterSpacing: "-0.02em", fontWeight: "600" },
  title: { size: "16px", lineHeight: "1.3", letterSpacing: "-0.01em", fontWeight: "600" },
  subhead: { size: "14px", lineHeight: "1.4", letterSpacing: "-0.01em", fontWeight: "600" },
  lead: { size: "18px", lineHeight: "1.55", fontWeight: "400" },
  body: { size: "15px", lineHeight: "1.6", fontWeight: "400" },
  small: { size: "13px", lineHeight: "1.5", fontWeight: "400" },
  label: { size: "12px", lineHeight: "1.5", fontWeight: "500" },
  action: { size: "13px", lineHeight: "1.5", fontWeight: "500" },
} as const satisfies Record<string, TextStep>;

/** Three corners: controls, cards and panels, and fully round pills and dots. */
export const radius = {
  field: "0.375rem",
  card: "0.625rem",
  pill: "9999px",
} as const;

/**
 * Hairline draws edges with 1px lines, not shadows. The one shadow is for
 * what floats above the page, such as menus and popovers.
 */
export const shadow = {
  panel: "0 1px 4px rgb(0 0 0 / 20%)",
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
