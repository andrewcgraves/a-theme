# Changelog

## 0.2.1: Ink underline tabs

### Changed

- **Tabs.** `TAB_CLASS` drops the boxed surface fill on the current tab. The current tab, marked
  `aria-current="page"` or `aria-selected="true"`, turns ink and gets a 2px ink bar on the 1px line
  below the row, like Vercel's tabs. Hover keeps the surface fill. The bar sits 12px below the
  tab, so put the row 12px above its line (`py-3 border-b` on a bar, or `pb-3 border-b` under the
  row), or set `--tab-rule-gap` on the row for another gap.
- **`TAB_LIST_CLASS`** centres its items and makes each child a flex box, so a tab inside an `li`
  keeps its 28px height.

## 0.2.0: Hairline

The look moves to Hairline, light only. Apps on `v0.1.0` keep the old look until they bump.

### Changed

- **Colours.** Eight colours instead of thirteen: ink, ink muted, ink faint, white, surface,
  border, coral and error, plus the `primary` alias (ink). Ink `#121212` → `#111113`, ink muted
  `#4a4a4f` → `#5b5b63`, ink faint `#b8b8be` → `#a1a1aa`, surface `#f4f4f5` → `#fafafa`, border
  `#e5e5e5` → `#e4e4e7`, error `#c2453b` → `#b8473d`. Coral and white are unchanged.
- **Removed colours.** `ink-true` (use `ink`), `placeholder` (the skeleton now uses `border`),
  `apricot` and `slate` (nothing in the theme used them; an app that does keeps them as its own
  tokens), and the `focus` and `accent` aliases (both were coral; use `coral`).
- **Type.** Labels (`t-label`) and button text (`t-action`) are sentence case at 12 and 13px
  medium, no longer uppercase and tracked. Display 64 → 56px, heading 28 → 24px, title 20 → 16px,
  subhead 16 → 14px, body 16 → 15px, small 14 → 13px, lead 18–21 → 18px. Headings are semibold
  (600) rather than bold (700).
- **Buttons and fields** are 32px tall with 1px lines. Secondary and destructive buttons are white
  with a line; disabled controls are a surface fill with faint text rather than half
  opacity. Fields show a coral border and faint coral ring on focus.
- **Links.** Inline links are ink with a coral underline. Action links no longer underline on
  hover. List cards are white with a hairline; a list card frame is dashed.
- **Selected and pressed** states use an 8% coral tint (was 10%).
- **Removed `SELECTED_CHOICE_CLASS`.** It duplicated the pressed toggle button. Use `TOGGLE_BUTTON_CLASS`, or `PRESSED_CHOICE_CLASS` with `aria-pressed` on another control.
- **Radii and shadows.** Three radii instead of five: `field` (4 → 6px) for controls, `card` (12 → 10px) for
  cards, panels and the segmented track, and `pill`. `box` (8px) and `selector` (16px) are removed;
  `.nav-pill` now uses `card`. One shadow, `panel`, for menus and popovers; `bar` is removed, so an
  app that needs it keeps it as its own token.
- **`.arrow-link`** now lines its arrow up with the text on its own, without needing a flex class from the app.
- **base.css** sets body text at the body step (15px) and keeps the root at 16px.

### Added

- The `primary` colour alias (ink).
- Font `mono`: the system monospace, for dates, times and ids through `font-mono`.
- Recipes `TEXT_BUTTON_CLASS`, `SEGMENTED_CLASS`, `SEGMENT_CLASS`, `TAB_LIST_CLASS`, `TAB_CLASS`,
  `BADGE_CLASS`, `BADGE_SCHEDULED_CLASS`, `BADGE_HELD_CLASS`, `BADGE_CANCELLED_CLASS`,
  `CHECKBOX_CLASS` and `CARD_CLASS`.
- A test that recipes use only theme colours, so status never gets a colour of its own.
- `docs/graphite.md`: the dark direction, as a reference only.

## 0.1.0

The first shared theme, from andrewcgraves.com with Sparks Effect's additions.
