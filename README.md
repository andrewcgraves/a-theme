# a-theme

One home for the look of Andrew's apps: andrewcgraves.com, Sparks Effect and Civic Scanner. It
plays the part Zendesk Garden plays for Zendesk, at a much smaller size: design tokens, a Tailwind
4 theme, a few shared component classes and class-string recipes, and the logo and icon files.

The foundation is the theme on andrewcgraves.com (`styles/globals.css`). Sparks Effect already
runs a grown-up copy of that theme (`website/src/theme.css`), so its additions are here too: the
type scale and text roles, the error and faint ink colours, shadows, the button, field and link
recipes, and its icons.

## The look: Hairline

From v0.2.0 the theme is **Hairline**: the same ink, white, coral, Inter and Open Sans, with grey
fills traded for 1px lines, 32px controls, and labels and buttons in sentence case at 12 and 13px
medium. It is **light only**. Ink is the primary colour; coral marks focus, selection, links and
what's coming up. Status uses only those colours, never a green, blue or amber of its own: a
coral dot for scheduled, grey for held, a dashed line and struck-through word for cancelled.

A dark direction, Graphite, was drawn alongside it and kept as a reference only; nothing in `dist/`
ships it. Its values are in [`docs/graphite.md`](docs/graphite.md). What changed from v0.1.0 is in
[`CHANGELOG.md`](CHANGELOG.md).

## What's in it

| Path                     | What it is                                                                                |
| ------------------------ | ----------------------------------------------------------------------------------------- |
| `src/tokens.ts`          | The source of truth: colours, fonts, type scale, radii, shadows, easing and layout.       |
| `dist/theme.css`         | Tailwind 4 entry: `@theme` tokens, layout variables and the `t-*` text roles.             |
| `dist/tokens.css`        | The same tokens as plain CSS variables on `:root`, for anything without Tailwind.         |
| `dist/tokens.json`       | The same tokens as JSON, for scripts, Figma imports or Go templates.                      |
| `dist/base.css`          | Opt-in page defaults: body font and colour, focus ring, selection colour, reduced motion. |
| `dist/components.css`    | Opt-in classes: `.nav-pill`, `.arrow-link`, `.logo-triangle` and `.skeleton`.             |
| `dist/fonts.css`         | Self-hosted Inter and Open Sans from Fontsource (SIL Open Font License 1.1).              |
| `@andrewcgraves/a-theme` | JS/TS: the token objects plus `cssVar()`, `colorValue()` and `readColor()`.               |
| `.../a-theme/recipes`    | Tailwind class strings: buttons, segmented toggle, tabs, badges, fields, links and cards. |
| `assets/logos/`          | The AG mark (SVG with the hover triangle, 64px PNG, favicon) and the large dark logo.     |
| `assets/icons/`          | Arrow left and right, globe, locate and pin, all drawn in `currentColor`.                 |

`dist/` is committed, so installing straight from GitHub needs no build step.

## Install

All three apps already run Tailwind 4, so the theme is a Tailwind 4 stylesheet first. Install it
from GitHub at a tag:

```sh
# andrewcgraves.com (yarn)
yarn add @andrewcgraves/a-theme@github:andrewcgraves/a-theme#v0.2.0

# Sparks Effect website (npm)
npm install @andrewcgraves/a-theme@github:andrewcgraves/a-theme#v0.2.0

# Civic Scanner web (pnpm)
pnpm add @andrewcgraves/a-theme@github:andrewcgraves/a-theme#v0.2.0
```

`v0.2.0` is Hairline. `v0.1.0` is the earlier look (uppercase labels and buttons, grey fills,
4px fields); an app that isn't ready for Hairline stays on that tag. Until a tag exists, use a
commit hash in its place rather than `#main`, so an app only changes look when it's bumped.

## Use it

### CSS

In the app's main stylesheet, after Tailwind:

```css
@import "tailwindcss";
@import "@andrewcgraves/a-theme/fonts.css"; /* skip if the app loads the fonts itself */
@import "@andrewcgraves/a-theme/theme.css";
@import "@andrewcgraves/a-theme/base.css"; /* optional */
@import "@andrewcgraves/a-theme/components.css"; /* optional */

/* App-only tokens go after, and win: */
@theme {
  --color-data-origin: var(--color-coral);
}
```

That gives every app the same utilities: `text-ink`, `bg-surface`, `border-border`, `bg-coral/10`,
`font-display`, `font-mono`, `rounded-field`, `shadow-panel`, `ease-smooth` and the rest, plus
nine text roles, one per purpose. Headings, labels and buttons use Inter; reading text uses Open
Sans; dates, times and ids use the system monospace through `font-mono`.

| Role        | Use                                | Replaces                                   |
| ----------- | ---------------------------------- | ------------------------------------------ |
| `t-display` | Page title                         | site `.t-header`                           |
| `t-heading` | Section heading                    | `t-h2`                                     |
| `t-title`   | Card, row and sub-section titles   | `t-h3`, `t-card-title`                     |
| `t-subhead` | Small bold heading, an app's name  | `t-wordmark`                               |
| `t-lead`    | Intro paragraph                    |                                            |
| `t-body`    | Body copy                          |                                            |
| `t-small`   | Typed values, dates, notes, errors | `t-field`, `t-meta`, `t-note`, `t-error`   |
| `t-label`   | Field labels, eyebrows, tags       | `t-eyebrow`, `t-tag`, site `.t-microlabel` |
| `t-action`  | Button, nav and action-link text   | site `.t-btn`                              |

Each role sets everything but colour, so pair it with a colour utility: `t-heading text-ink`.
A variant is a utility, not a new role: `t-small text-error` for an error, `t-small italic` for a
caption. `test/typography.test.ts` fails if two roles end up looking the same.

### Recipes

```tsx
// React (andrewcgraves.com, Civic Scanner)
import { BADGE_SCHEDULED_CLASS, PRIMARY_BUTTON_CLASS } from "@andrewcgraves/a-theme/recipes";

<button className={PRIMARY_BUTTON_CLASS}>Save</button>;
<span className={BADGE_SCHEDULED_CLASS}>Scheduled</span>;
```

```vue
<!-- Vue (Sparks Effect) -->
<script setup lang="ts">
import { PRIMARY_BUTTON_CLASS } from "@andrewcgraves/a-theme/recipes";
</script>

<template><button :class="PRIMARY_BUTTON_CLASS">Save</button></template>
```

`theme.css` already tells Tailwind to read the recipes file inside the package, so their classes
are generated without any `@source` line in the app.

| Recipe                                                          | What it is                                                               |
| --------------------------------------------------------------- | ------------------------------------------------------------------------ |
| `PRIMARY_`, `SECONDARY_`, `DESTRUCTIVE_BUTTON_CLASS`            | 32px buttons: solid ink, white with a line, error text.                  |
| `TEXT_BUTTON_CLASS`                                             | A button that is just text: ink, coral underline on hover.               |
| `TOGGLE_BUTTON_CLASS`, `PRESSED_CHOICE_CLASS`                   | A secondary button that stays pressed (`aria-pressed`) in coral.         |
| `SEGMENTED_CLASS`, `SEGMENT_CLASS`                              | Upcoming / Past / All: a track and its options (`aria-pressed`).         |
| `TAB_LIST_CLASS`, `TAB_CLASS`                                   | Tabs and nav links; the current one gets an ink bar on the line below.   |
| `BADGE_CLASS`, `BADGE_SCHEDULED_`, `_HELD_`, `_CANCELLED_CLASS` | Pills with a dot in theme colours only.                                  |
| `FIELD_LABEL_CLASS`, `FIELD_INPUT_CLASS`, `CHECKBOX_CLASS`      | 32px fields with a coral focus border and ring; ink checkboxes.          |
| `ACTION_LINK_CLASS`, `INLINE_LINK_CLASS`                        | Muted action links; ink inline links with a coral underline.             |
| `CARD_CLASS`, `LIST_CARD_LINK_CLASS`, `LIST_CARD_FRAME_CLASS`   | Hairline panels; a list card that's a link, and a dashed one that isn't. |

### Tokens in code

```ts
import { color, cssVar, readColor } from "@andrewcgraves/a-theme";

cssVar("coral"); // "var(--color-coral)", for inline styles
readColor("coral"); // "#e1665b", or the app's override, for MapLibre paint or a canvas
color.ink; // "#111113"
```

### Assets

Import the files the way the app's bundler handles images, or copy them into `public/`:

```ts
import markUrl from "@andrewcgraves/a-theme/assets/logos/ag-mark.svg";
```

For the hover turn of the mark's triangle, inline `ag-mark.svg` inside an element with class
`logo-link`; `components.css` does the rest.

## Per app

**andrewcgraves.com.** Swap its `@theme` block and `.t-*` classes in `styles/globals.css` for the
imports above. Its page-specific classes (projects, ceramics, project detail) stay in the site. Its
daisyUI theme can point its colours at the shared tokens and keep its radii, which already match:

```css
@plugin "daisyui/theme" {
  name: "default-theme";
  default: true;
  --color-primary: var(--color-coral);
  --color-secondary: #ef9261; /* apricot, now kept in the site */
  /* radius and size lines as they are today */
}
```

**Sparks Effect.** `website/src/theme.css` becomes the imports above plus what stays app-only: its
two data colours and `--shadow-drop-above` and `--shadow-drop-below`. The button, field and link
style files can re-export from `@andrewcgraves/a-theme/recipes`, and `themeTokens.ts` can use
`readColor()`. To keep its 1px focus hairline, it sets `--focus-ring-width: 1px` and
`--focus-ring-offset: 1px` in its own `:root`.

**Civic Scanner.** Hairline was drawn for its redesign (P-CIV-28), so it moves onto the theme
rather than keeping its own palette. That means dropping, in its `globals.css`:

- its own `@theme` colours: its `line` and `line-strong` both become `border`, its
  blue accent (`#1d5a92`) becomes ink for actions and coral for focus and links;
- its dark mode (`prefers-color-scheme: dark` overrides), since the theme is light only;
- its status colours for scheduled, held and cancelled, in favour of the `BADGE_*` recipes;
- the system font stack, for Inter and Open Sans. Its CSP allows fonts from `'self'` only, which
  `fonts.css` meets because the fonts are bundled.

Its AI palette and error surface have no counterpart here yet; that's a choice for P-CIV-28.

## Where the apps disagree

These are the choices made here. Each is one value in `src/tokens.ts` or `css/` to change.

- **Labels.** The site's micro label is 10px uppercase; Sparks Effect's eyebrow is 12px italic
  Open Sans and its tag 12px bold Inter. This has one `t-label`: 12px Inter medium, sentence case.
- **Titles.** The site's card title is 24px; Sparks Effect's h3 is 20px. This has `t-title` at
  16px and `t-subhead` at 14px, both semibold.
- **Button text.** Both apps uppercase it. `t-action` is 13px medium in sentence case.
- **Body text.** Both apps read at 16px. `t-body` is 15px; the root stays 16px, so rem units don't
  change.
- **Text selection.** The site selects in solid coral with white text (3.4:1). This uses Sparks
  Effect's ink on a 30% coral tint.
- **Focus ring.** The site draws 2px with a 3px offset; Sparks Effect draws a 1px hairline. This
  uses the site's 2px, with both as variables. Fields show a coral border and a faint coral ring
  in its place.
- **Fonts.** The site loads Inter and Open Sans from Google Fonts; Sparks Effect self-hosts the
  variable versions. This self-hosts, and the font stacks name both, so either way works.
- **Nav.** The site's ink `.nav-pill` stays in `components.css` for the site; Hairline apps use
  `TAB_CLASS`: muted text, and an ink bar under the current one, on the line below the row.

## Preview

Every token, text role, recipe, component class, icon, and logo, as rendered in Chromium:

![Every part of the theme on one page](docs/screenshots/overview.png)

One image per section is in [`docs/screenshots/`](docs/screenshots/). `pnpm preview` builds the
page at `preview/index.html` from `dist/`, so it shows exactly what the apps get. CI screenshots it
on every PR and uploads the images as the `screenshots` artifact; add the `screenshots` label to a
PR to have CI commit fresh images to its branch.

## Develop

```sh
pnpm install
pnpm build         # tsc, then scripts/build-css.mjs writes dist/*.css and tokens.json
pnpm test          # contrast checks, recipe rules, and a real Tailwind build of dist/theme.css
pnpm typecheck
pnpm format:check
pnpm check:dist    # fails if dist/ isn't what src/ and css/ build
pnpm preview       # builds preview/index.html; open it in a browser
pnpm screenshots   # preview, then docs/screenshots/*.png (needs a Playwright Chromium)
```

Change tokens in `src/tokens.ts` and the hand-written CSS in `css/`, never in `dist/`. Commit the
rebuilt `dist/` in the same commit. Release by tagging `vX.Y.Z` on `main` and bumping the tag in
each app.
