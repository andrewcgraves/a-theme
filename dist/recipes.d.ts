/**
 * Tailwind class strings for common controls, from Sparks Effect
 * (website/src/components/buttonStyles.ts, fieldStyles.ts, linkStyles.ts).
 * They are plain strings, so React (`className`) and Vue (`:class`) use them
 * the same way. dist/theme.css points Tailwind at this file, so every class
 * here is generated in the app that imports the theme.
 *
 * Coral marks selected, focus and primary; hover is ink. Never put white text
 * on solid coral or coral body text on white: both are 3.4:1.
 */
export declare const SELECTED_CHOICE_CLASS = "border-coral bg-coral/10 text-ink";
export declare const PRESSED_CHOICE_CLASS =
  "aria-pressed:border-coral aria-pressed:bg-coral/10 aria-pressed:text-ink";
export declare const PRIMARY_BUTTON_CLASS =
  "font-display text-btn cursor-pointer rounded-(--radius-field) px-4 py-2.5 uppercase transition-colors duration-200 ease-(--ease-smooth) disabled:cursor-not-allowed disabled:opacity-50 bg-ink text-white hover:bg-ink-muted disabled:hover:bg-ink";
export declare const DESTRUCTIVE_BUTTON_CLASS =
  "font-display text-btn cursor-pointer rounded-(--radius-field) px-4 py-2.5 uppercase transition-colors duration-200 ease-(--ease-smooth) disabled:cursor-not-allowed disabled:opacity-50 border border-coral bg-white text-error hover:bg-error hover:text-white";
export declare const SECONDARY_BUTTON_CLASS =
  "font-display text-btn cursor-pointer rounded-(--radius-field) border border-border px-3 py-1.5 uppercase hover:bg-white disabled:cursor-not-allowed disabled:opacity-50";
export declare const TOGGLE_BUTTON_CLASS =
  "font-display text-btn cursor-pointer rounded-(--radius-field) border border-border px-3 py-1.5 uppercase hover:bg-white disabled:cursor-not-allowed disabled:opacity-50 aria-pressed:border-coral aria-pressed:bg-coral/10 aria-pressed:text-ink";
export declare const FIELD_LABEL_CLASS = "t-eyebrow flex flex-col gap-1 text-ink-muted";
export declare const FIELD_INPUT_CLASS =
  "t-field rounded-(--radius-field) border border-border bg-white px-2 py-1.5 text-ink focus-visible:border-coral focus-visible:outline-none";
export declare const ACTION_LINK_BASE_CLASS =
  "font-display text-btn cursor-pointer text-ink-muted uppercase transition-colors duration-200 ease-(--ease-smooth) underline-offset-4 hover:text-ink hover:underline";
/** Grows a small target to 44px on touch screens without changing its layout. */
export declare const HIT_AREA_CLASS =
  "pointer-coarse:min-h-11 pointer-coarse:py-3 pointer-coarse:-my-3";
export declare const ACTION_LINK_CLASS =
  "font-display text-btn cursor-pointer text-ink-muted uppercase transition-colors duration-200 ease-(--ease-smooth) underline-offset-4 hover:text-ink hover:underline pointer-coarse:min-h-11 pointer-coarse:py-3 pointer-coarse:-my-3";
export declare const INLINE_LINK_CLASS =
  "underline transition-colors duration-200 ease-(--ease-smooth) hover:text-ink hover:decoration-2";
export declare const LIST_CARD_FRAME_CLASS =
  "t-body flex flex-col gap-1 rounded-(--radius-field) border border-border px-3 py-2";
export declare const LIST_CARD_LINK_CLASS =
  "t-body flex flex-col gap-1 rounded-(--radius-field) border border-border px-3 py-2 bg-surface text-ink transition-colors duration-200 ease-(--ease-smooth) hover:border-coral";
