/**
 * Tailwind class strings for common controls, in the Hairline look: 32px
 * controls, 1px lines and sentence-case labels. They are plain strings, so
 * React (`className`) and Vue (`:class`) use them the same way. dist/theme.css
 * points Tailwind at this file, so every class here is generated in the app
 * that imports the theme.
 *
 * Ink is the primary colour. Coral marks focus, selection, links and what's
 * coming up; it never carries text. Never put white text on solid coral or
 * coral body text on white: both are 3.4:1. Status uses only theme colours,
 * never a green, blue or amber of its own; test/tokens.test.ts enforces it.
 */
/** A coarse pointer grows a small target to 44px without changing its layout. */
export declare const HIT_AREA_CLASS =
  "pointer-coarse:min-h-11 pointer-coarse:py-3 pointer-coarse:-my-3";
/**
 * The coral selected look, on anything marked aria-pressed="true". The toggle
 * button uses it; add it to another control that toggles the same way.
 */
export declare const PRESSED_CHOICE_CLASS =
  "aria-pressed:border-coral aria-pressed:bg-coral/8 aria-pressed:text-ink";
/** The one main action on a screen: solid ink. */
export declare const PRIMARY_BUTTON_CLASS =
  "t-action inline-flex h-8 cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-(--radius-field) border px-3.5 transition-colors duration-200 ease-(--ease-smooth) disabled:cursor-not-allowed disabled:border-border disabled:bg-surface disabled:text-ink-faint border-primary bg-primary text-white hover:border-ink-muted hover:bg-ink-muted";
/** Everything else: white with a line. */
export declare const SECONDARY_BUTTON_CLASS =
  "t-action inline-flex h-8 cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-(--radius-field) border px-3.5 transition-colors duration-200 ease-(--ease-smooth) disabled:cursor-not-allowed disabled:border-border disabled:bg-surface disabled:text-ink-faint border-border bg-white text-ink hover:bg-surface";
/**
 * Just text, no box: Skip, Show more, Edit, Next. Ink with a coral underline on
 * hover, like an inline link, but a button. Still 32px tall so it lines up
 * with other buttons in a row.
 */
export declare const TEXT_BUTTON_CLASS =
  "t-action inline-flex h-8 cursor-pointer items-center gap-1.5 whitespace-nowrap text-ink decoration-coral decoration-1 underline-offset-3 hover:underline disabled:cursor-not-allowed disabled:text-ink-faint disabled:no-underline";
/** A secondary button that stays pressed: set aria-pressed. */
export declare const TOGGLE_BUTTON_CLASS =
  "t-action inline-flex h-8 cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-(--radius-field) border px-3.5 transition-colors duration-200 ease-(--ease-smooth) disabled:cursor-not-allowed disabled:border-border disabled:bg-surface disabled:text-ink-faint border-border bg-white text-ink hover:bg-surface aria-pressed:border-coral aria-pressed:bg-coral/8 aria-pressed:text-ink";
/** Delete and other actions that can't be undone: error text, filled on hover. */
export declare const DESTRUCTIVE_BUTTON_CLASS =
  "t-action inline-flex h-8 cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-(--radius-field) border px-3.5 transition-colors duration-200 ease-(--ease-smooth) disabled:cursor-not-allowed disabled:border-border disabled:bg-surface disabled:text-ink-faint border-border bg-transparent text-error hover:border-error hover:bg-error hover:text-white";
/** The track around a few views that exclude each other: Upcoming, Past, All. */
export declare const SEGMENTED_CLASS =
  "inline-flex gap-0.5 rounded-(--radius-card) border border-border bg-surface p-0.5";
/**
 * One option in the track. Mark the chosen one with aria-pressed="true", or
 * aria-selected="true" when the track is a tablist.
 */
export declare const SEGMENT_CLASS =
  "t-action inline-flex h-6.5 cursor-pointer items-center rounded-(--radius-field) border border-transparent px-3 text-ink-muted transition-colors duration-200 ease-(--ease-smooth) hover:text-ink aria-pressed:border-border aria-pressed:bg-white aria-pressed:text-ink aria-selected:border-border aria-selected:bg-white aria-selected:text-ink";
/**
 * A row of tabs or nav links. Put the row 12px above a 1px line (a bar with
 * `py-3 border-b`, or `pb-3 border-b` under the row) and the current tab's bar
 * lands on that line. For another gap, set `--tab-rule-gap` on the row.
 */
export declare const TAB_LIST_CLASS = "flex items-center gap-1 *:flex";
/**
 * One tab or nav link: plain muted text with a surface fill on hover. The
 * current one, marked aria-current="page" or aria-selected="true", turns ink
 * and gets a 2px ink bar on the line below the row. The bar is placed from the
 * tab's centre, so HIT_AREA_CLASS doesn't move it.
 */
export declare const TAB_CLASS =
  "t-action relative inline-flex h-7 cursor-pointer items-center rounded-(--radius-field) px-2.5 text-ink-muted transition-colors duration-200 ease-(--ease-smooth) hover:bg-surface hover:text-ink after:pointer-events-none after:absolute after:inset-x-2.5 after:top-[calc(50%+0.875rem+var(--tab-rule-gap,0.75rem)-1px)] after:h-0.5 after:rounded-(--radius-pill) after:bg-ink after:opacity-0 aria-[current=page]:text-ink aria-[current=page]:after:opacity-100 aria-selected:text-ink aria-selected:after:opacity-100";
/** Neutral badge with no dot, for counts and tags. */
export declare const BADGE_CLASS =
  "t-label inline-flex h-5 items-center gap-1.5 whitespace-nowrap rounded-(--radius-pill) border px-2 border-border text-ink";
/** Coming up: outline with a coral dot. */
export declare const BADGE_SCHEDULED_CLASS =
  "t-label inline-flex h-5 items-center gap-1.5 whitespace-nowrap rounded-(--radius-pill) border px-2 before:block before:size-1.5 before:shrink-0 before:rounded-(--radius-pill) before:content-[''] border-border text-ink before:bg-coral";
/** Done: surface fill with a grey dot. */
export declare const BADGE_HELD_CLASS =
  "t-label inline-flex h-5 items-center gap-1.5 whitespace-nowrap rounded-(--radius-pill) border px-2 before:block before:size-1.5 before:shrink-0 before:rounded-(--radius-pill) before:content-[''] border-border bg-surface text-ink-muted before:bg-ink-muted";
/** Called off: dashed outline, hollow dot, struck-through word. */
export declare const BADGE_CANCELLED_CLASS =
  "t-label inline-flex h-5 items-center gap-1.5 whitespace-nowrap rounded-(--radius-pill) border px-2 before:block before:size-1.5 before:shrink-0 before:rounded-(--radius-pill) before:content-[''] border-dashed border-border text-ink-muted line-through decoration-1 before:border before:border-ink-muted";
export declare const FIELD_LABEL_CLASS = "t-label flex flex-col gap-1.5 text-ink-muted";
export declare const FIELD_INPUT_CLASS =
  "t-small h-8 rounded-(--radius-field) border border-border bg-white px-2.5 text-ink placeholder:text-ink-faint focus-visible:border-coral focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-coral/8 disabled:cursor-not-allowed disabled:bg-surface disabled:text-ink-faint";
/** A native checkbox or radio, filled with ink when checked. */
export declare const CHECKBOX_CLASS = "size-4 cursor-pointer accent-ink";
export declare const ACTION_LINK_BASE_CLASS =
  "t-action inline-flex cursor-pointer items-center gap-1.5 text-ink-muted transition-colors duration-200 ease-(--ease-smooth) hover:text-ink";
export declare const ACTION_LINK_CLASS =
  "t-action inline-flex cursor-pointer items-center gap-1.5 text-ink-muted transition-colors duration-200 ease-(--ease-smooth) hover:text-ink pointer-coarse:min-h-11 pointer-coarse:py-3 pointer-coarse:-my-3";
/** A link inside running text: ink with a coral underline. */
export declare const INLINE_LINK_CLASS =
  "text-ink underline decoration-coral decoration-1 underline-offset-3 hover:decoration-2";
/** A white panel with a hairline: lists, sidebars, settings groups. */
export declare const CARD_CLASS = "rounded-(--radius-card) border border-border bg-white";
/** A card that isn't a link: dashed, so it doesn't look clickable. */
export declare const LIST_CARD_FRAME_CLASS =
  "t-body flex flex-col gap-1 rounded-(--radius-card) border px-4 py-3.5 text-ink border-dashed border-border";
/** A card that is a link: hairline, coral on hover. */
export declare const LIST_CARD_LINK_CLASS =
  "t-body flex flex-col gap-1 rounded-(--radius-card) border px-4 py-3.5 text-ink border-border bg-white transition-colors duration-200 ease-(--ease-smooth) hover:border-coral";
