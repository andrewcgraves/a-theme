# a-theme

One home for the look of Andrew's apps: andrewcgraves.com, Sparks Effect and Civic Scanner. It
plays the part Zendesk Garden plays for Zendesk, at a much smaller size: design tokens, a Tailwind
4 theme, a few shared component classes and class-string recipes, and the logo and icon files.

The foundation is the theme on andrewcgraves.com (`styles/globals.css`). Sparks Effect already
runs a grown-up copy of that theme (`website/src/theme.css`), so its additions are here too: the
type scale and text roles, the error and faint ink colours, shadows, the button, field and link
recipes, and its icons.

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
| `.../a-theme/recipes`    | Tailwind class strings for buttons, fields, links and list cards, for React and Vue.      |
| `assets/logos/`          | The AG mark (SVG with the hover triangle, 64px PNG, favicon) and the large dark logo.     |
| `assets/icons/`          | Arrow left and right, globe, locate and pin, all drawn in `currentColor`.                 |

`dist/` is committed, so installing straight from GitHub needs no build step.

## Install

All three apps already run Tailwind 4, so the theme is a Tailwind 4 stylesheet first. Install it
from GitHub at a tag:

```sh
# andrewcgraves.com (yarn)
yarn add @andrewcgraves/a-theme@github:andrewcgraves/a-theme#v0.1.0

# Sparks Effect website (npm)
npm install @andrewcgraves/a-theme@github:andrewcgraves/a-theme#v0.1.0

# Civic Scanner web (pnpm)
pnpm add @andrewcgraves/a-theme@github:andrewcgraves/a-theme#v0.1.0
```

Until a `v0.1.0` tag exists, use `#main` in place of the tag.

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
`font-display`, `rounded-field`, `shadow-panel`, `ease-smooth` and the rest, plus nine text roles,
one per purpose. Headings, labels and buttons use Inter; reading text uses Open Sans.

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

Each role sets everything but colour, so pair it with a colour utility: `t-heading text-ink-true`.
A variant is a utility, not a new role: `t-small text-error` for an error, `t-small italic` for a
caption. `test/typography.test.ts` fails if two roles end up looking the same.

### Recipes

```tsx
// React (andrewcgraves.com, Civic Scanner)
import { PRIMARY_BUTTON_CLASS } from "@andrewcgraves/a-theme/recipes";

<button className={PRIMARY_BUTTON_CLASS}>Save</button>;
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

### Tokens in code

```ts
import { color, cssVar, readColor } from "@andrewcgraves/a-theme";

cssVar("coral"); // "var(--color-coral)", for inline styles
readColor("coral"); // "#e1665b", or the app's override, for MapLibre paint or a canvas
color.ink; // "#121212"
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
  --color-secondary: var(--color-apricot);
  /* radius and size lines as they are today */
}
```

**Sparks Effect.** `website/src/theme.css` becomes the imports above plus what stays app-only: its
two data colours and `--shadow-drop-above` and `--shadow-drop-below`. The button, field and link
style files can re-export from `@andrewcgraves/a-theme/recipes`, and `themeTokens.ts` can use
`readColor()`. To keep its 1px focus hairline, it sets `--focus-ring-width: 1px` and
`--focus-ring-offset: 1px` in its own `:root`.

**Civic Scanner.** It has its own palette and isn't a drop-in yet; see below. The Site Design
Refresh project (P-CIV-28) is the place to decide whether it moves to this theme or this theme
grows a second palette.

## Where the apps disagree

These are the choices made here. Each is one value in `src/tokens.ts` or `css/` to change.

- **Labels.** The site's micro label is 10px; Sparks Effect's eyebrow is 12px italic Open Sans and
  its tag 12px bold Inter. This has one `t-label`: 12px Inter semibold, upright, uppercase.
- **Titles.** The site's card title is 24px; Sparks Effect's h3 is 20px. This has one `t-title`
  at 20px, and Sparks Effect's 17px wordmark folds into the 16px `t-subhead`.
- **Text selection.** The site selects in solid coral with white text (3.4:1). This uses Sparks
  Effect's ink on a 30% coral tint.
- **Focus ring.** The site draws 2px with a 3px offset; Sparks Effect draws a 1px hairline. This
  uses the site's 2px, with both as variables.
- **Fonts.** The site loads Inter and Open Sans from Google Fonts; Sparks Effect self-hosts the
  variable versions. This self-hosts, and the font stacks name both, so either way works.
- **Button text.** The site's `.t-btn` isn't uppercase (its nav uppercases in code); `t-action`
  is.

Civic Scanner differs much more, and nothing in it was changed:

- It uses the system font stack, not Inter and Open Sans.
- Its accent and focus colour is blue (`#1d5a92`), not coral.
- The same names mean different things: its `--color-surface` is white (here `#f4f4f5`), its ink
  is `#1a1d21` (here `#121212`), its muted ink is `#4b535e` (here `#4a4a4f`), and it calls lines
  `line` where this calls them `border`.
- It has a dark mode. This theme is light only.
- It has status colours (scheduled, held, cancelled), an AI palette and an error surface that
  have no counterpart here.

Imported into Civic Scanner as it stands, `theme.css` would turn its focus ring coral and change
its surface and ink colours wherever its own `@theme` doesn't come after the import.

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
