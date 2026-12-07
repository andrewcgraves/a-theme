import { type ColorName } from "./tokens.js";
/** The CSS variable a colour lives in, for inline styles: `style={{ color: cssVar("coral") }}`. */
export declare function cssVar(name: ColorName): string;
/** A colour's literal value, resolving aliases. */
export declare function colorValue(name: ColorName): string;
/**
 * The colour as the page has it now, for code that needs a literal string,
 * such as MapLibre paint or a canvas. An app that overrides a variable gets its
 * override; outside a browser, or before the stylesheet loads, it gets the
 * library's value.
 */
export declare function readColor(name: ColorName): string;
