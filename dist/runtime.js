import { color, colorAlias } from "./tokens.js";
/** The CSS variable a colour lives in, for inline styles: `style={{ color: cssVar("coral") }}`. */
export function cssVar(name) {
  return `var(--color-${name})`;
}
/** A colour's literal value, resolving aliases. */
export function colorValue(name) {
  if (name in colorAlias) return color[colorAlias[name]];
  return color[name];
}
/**
 * The colour as the page has it now, for code that needs a literal string,
 * such as MapLibre paint or a canvas. An app that overrides a variable gets its
 * override; outside a browser, or before the stylesheet loads, it gets the
 * library's value.
 */
export function readColor(name) {
  const fallback = colorValue(name);
  if (typeof getComputedStyle !== "function" || typeof document === "undefined") return fallback;
  const value = getComputedStyle(document.documentElement)
    .getPropertyValue(`--color-${name}`)
    .trim();
  return value || fallback;
}
