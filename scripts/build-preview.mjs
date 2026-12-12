// Builds preview/index.html, a specimen page of everything the theme ships,
// and its stylesheet. The recipes and colour swatches come from dist, so the
// page shows exactly what an app gets. Run `pnpm build` first.
import { execFileSync } from "node:child_process";
import { copyFileSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const out = join(root, "preview");
const recipes = await import(join(root, "dist", "recipes.js"));
const { tokens } = await import(join(root, "dist", "tokens.js"));

const esc = (s) => s.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll('"', "&quot;");
const svg = (path) => readFileSync(join(root, "assets", path), "utf8").replace(/<\?xml[^>]*>/, "");

function section(id, title, body) {
  return `
<section id="${id}" class="flex flex-col gap-6 border-t border-border py-10">
  <h2 class="t-heading text-ink-true">${title}</h2>
  ${body}
</section>`;
}

function label(text) {
  return `<span class="t-label text-ink-muted">${esc(text)}</span>`;
}

const colours = Object.entries(tokens.color)
  .map(
    ([name, value]) => `
  <figure class="flex flex-col gap-2">
    <div class="h-16 w-full rounded-field border border-border" style="background: var(--color-${name})"></div>
    <figcaption class="flex flex-col">
      <span class="t-subhead text-ink">${name}</span>
      <span class="t-small text-ink-muted">${value}</span>
    </figcaption>
  </figure>`
  )
  .join("");

const roles = [
  ["t-display", "Travel further by rail"],
  ["t-heading", "Section heading"],
  ["t-title", "Card, row or sub-section title"],
  ["t-subhead", "Small bold heading or an app's name"],
  ["t-lead", "An intro paragraph that sets up the page in a sentence or two."],
  ["t-body", "Body copy for everything else, set a touch smaller than the old 16px."],
  ["t-small", "Small text: typed values, dates, notes and errors"],
  ["t-label", "Label, eyebrow or tag"],
  ["t-action", "Button text"],
];
const type = roles
  .map(
    ([role, sample]) => `
  <div class="grid grid-cols-[9rem_1fr] items-baseline gap-6">
    ${label(role)}
    <span class="${role} text-ink">${sample}</span>
  </div>`
  )
  .join("");

const buttons = `
<div class="flex flex-wrap items-center gap-3">
  <button class="${recipes.PRIMARY_BUTTON_CLASS}">Create webhook</button>
  <button class="${recipes.SECONDARY_BUTTON_CLASS}">Cancel</button>
  <button class="${recipes.GHOST_BUTTON_CLASS}">Skip</button>
  <button class="${recipes.TEXT_BUTTON_CLASS}">Show more</button>
  <button class="arrow-link ${recipes.TEXT_BUTTON_CLASS}">Next <span class="arrow-right">${svg("icons/arrow-right.svg")}</span></button>
  <button class="${recipes.TOGGLE_BUTTON_CLASS}" aria-pressed="true">Selected</button>
  <button class="${recipes.TOGGLE_BUTTON_CLASS}" aria-pressed="false">Not selected</button>
  <button class="${recipes.DESTRUCTIVE_BUTTON_CLASS}">Delete</button>
  <button class="${recipes.PRIMARY_BUTTON_CLASS}" disabled>Disabled</button>
</div>
<div class="flex flex-wrap items-center gap-6">
  <div class="${recipes.SEGMENTED_CLASS}" role="group" aria-label="View">
    <button class="${recipes.SEGMENT_CLASS}" aria-pressed="true">Upcoming</button>
    <button class="${recipes.SEGMENT_CLASS}" aria-pressed="false">Past</button>
    <button class="${recipes.SEGMENT_CLASS}" aria-pressed="false">All</button>
  </div>
</div>`;

const fields = `
<div class="grid max-w-3xl grid-cols-3 gap-6">
  <label class="${recipes.FIELD_LABEL_CLASS}">Station
    <input class="${recipes.FIELD_INPUT_CLASS}" value="Union Station" />
  </label>
  <label class="${recipes.FIELD_LABEL_CLASS}">Webhook URL
    <input class="${recipes.FIELD_INPUT_CLASS}" value="https://example.com/hook" />
  </label>
  <label class="${recipes.FIELD_LABEL_CLASS}">Minutes
    <input class="${recipes.FIELD_INPUT_CLASS}" placeholder="30" />
  </label>
</div>
<div class="flex flex-wrap items-center gap-6">
  <label class="t-small inline-flex items-center gap-2 text-ink"><input type="checkbox" class="${recipes.CHECKBOX_CLASS}" checked /> Agenda changes</label>
  <label class="t-small inline-flex items-center gap-2 text-ink"><input type="checkbox" class="${recipes.CHECKBOX_CLASS}" /> Transcripts</label>
</div>`;

const links = `
<div class="flex flex-col gap-4">
  <div class="flex gap-6">
    <a href="#links" class="arrow-link ${recipes.ACTION_LINK_CLASS}">View agency <span class="arrow-right">${svg("icons/arrow-right.svg")}</span></a>
    <a href="#links" class="arrow-link ${recipes.ACTION_LINK_CLASS}"><span class="arrow-left">${svg("icons/arrow-left.svg")}</span> All agencies</a>
  </div>
  <p class="t-body text-ink">Body text with an <a href="#links" class="${recipes.INLINE_LINK_CLASS}">inline link</a> in it.</p>
  <div class="grid max-w-xl grid-cols-2 gap-4">
    <a href="#links" class="${recipes.LIST_CARD_LINK_CLASS}"><span class="t-subhead">List card link</span><span class="t-small text-ink-muted">A detail line</span></a>
    <div class="${recipes.LIST_CARD_FRAME_CLASS}"><span class="t-subhead">List card frame</span><span class="t-small text-ink-muted">Not a link</span></div>
  </div>
</div>`;

const navigation = `
<div class="flex flex-col gap-6">
  <nav class="${recipes.TAB_LIST_CLASS}" aria-label="Example">
    <a href="#navigation" class="${recipes.TAB_CLASS}" aria-current="page">Agencies</a>
    <a href="#navigation" class="${recipes.TAB_CLASS}">Meetings</a>
    <a href="#navigation" class="${recipes.TAB_CLASS}">Dashboard</a>
  </nav>
  <div class="${recipes.TAB_LIST_CLASS}" role="tablist" aria-label="Example tabs">
    <button class="${recipes.TAB_CLASS}" role="tab" aria-selected="true">Agenda</button>
    <button class="${recipes.TAB_CLASS}" role="tab" aria-selected="false">Transcript</button>
    <button class="${recipes.TAB_CLASS}" role="tab" aria-selected="false">Summary</button>
  </div>
</div>`;

const status = `
<div class="flex flex-col gap-6">
  <div class="flex flex-wrap items-center gap-3">
    <span class="${recipes.BADGE_SCHEDULED_CLASS}">Scheduled</span>
    <span class="${recipes.BADGE_HELD_CLASS}">Held</span>
    <span class="${recipes.BADGE_CANCELLED_CLASS}">Cancelled</span>
    <span class="${recipes.BADGE_CLASS}">12 items</span>
  </div>
  <div class="${recipes.CARD_CLASS} max-w-2xl overflow-hidden">
    ${[
      [
        "Thu",
        "10:00 AM",
        "Board of Directors",
        "Regular meeting · 12 items",
        "SCHEDULED",
        "Scheduled",
      ],
      [
        "Mon",
        "2:00 PM",
        "Operations and Safety Committee",
        "Committee · transcript ready",
        "HELD",
        "Held",
      ],
      ["Wed", "10:00 AM", "Board of Directors", "Special meeting", "CANCELLED", "Cancelled"],
    ]
      .map(
        ([day, time, title, detail, state, word]) => `
    <a href="#status" class="grid grid-cols-[6rem_1fr_auto] items-center gap-4 border-b border-border px-5 py-3.5 last:border-b-0 hover:bg-surface">
      <span class="flex flex-col font-mono text-xs"><span class="text-ink">${day}</span><span class="text-ink-muted">${time}</span></span>
      <span class="flex min-w-0 flex-col"><span class="t-subhead text-ink">${title}</span><span class="t-small text-ink-muted">${detail}</span></span>
      <span class="${recipes[`BADGE_${state}_CLASS`]}">${word}</span>
    </a>`
      )
      .join("")}
  </div>
</div>`;

const components = `
<div class="flex flex-wrap items-center gap-8">
  <div class="flex flex-col gap-2">${label("nav-pill")}
    <nav class="flex h-10 gap-6">
      <a class="nav-pill t-action" href="#components">Projects</a>
      <a class="nav-pill t-action" href="#components" aria-current="page">Ceramics</a>
    </nav>
  </div>
  <div class="flex flex-col gap-2">${label("arrow-link")}
    <a href="#components" class="arrow-link t-action text-ink">View project <span class="arrow-right">${svg("icons/arrow-right.svg")}</span></a>
  </div>
  <div class="flex flex-col gap-2">${label("logo-link")}
    <a href="#components" class="logo-link block w-12">${svg("logos/ag-mark.svg")}</a>
  </div>
  <div class="flex w-64 flex-col gap-2">${label("skeleton")}
    <div class="skeleton h-4 w-full rounded-field"></div>
    <div class="skeleton h-4 w-2/3 rounded-field"></div>
  </div>
</div>`;

const icons = readdirSync(join(root, "assets", "icons"))
  .sort()
  .map(
    (file) => `
  <figure class="flex flex-col items-center gap-2 text-ink">
    <span class="block size-8 [&>svg]:size-8">${svg(`icons/${file}`)}</span>
    <figcaption class="t-small text-ink-muted">${file}</figcaption>
  </figure>`
  )
  .join("");

const logos = `
<div class="flex flex-wrap items-end gap-10">
  <figure class="flex flex-col gap-2"><span class="block w-16">${svg("logos/ag-mark.svg")}</span><figcaption class="t-small text-ink-muted">ag-mark.svg</figcaption></figure>
  <figure class="flex flex-col gap-2"><img class="size-16" src="../assets/logos/ag-mark-64.png" alt="" /><figcaption class="t-small text-ink-muted">ag-mark-64.png</figcaption></figure>
  <figure class="flex flex-col gap-2"><img class="size-8" src="../assets/logos/favicon.ico" alt="" /><figcaption class="t-small text-ink-muted">favicon.ico</figcaption></figure>
  <figure class="flex flex-col gap-2"><img class="size-32" src="../assets/logos/ag-logo-large-dark.svg" alt="" /><figcaption class="t-small text-ink-muted">ag-logo-large-dark.svg</figcaption></figure>
</div>`;

const shape = `
<div class="flex flex-wrap gap-8">
  ${Object.keys(tokens.radius)
    .map(
      (r) =>
        `<figure class="flex flex-col gap-2"><div class="size-20 rounded-${r} bg-surface border border-border"></div><figcaption class="t-small text-ink-muted">rounded-${r}</figcaption></figure>`
    )
    .join("")}
  ${Object.keys(tokens.shadow)
    .map(
      (s) =>
        `<figure class="flex flex-col gap-2"><div class="size-20 rounded-card bg-white shadow-${s}"></div><figcaption class="t-small text-ink-muted">shadow-${s}</figcaption></figure>`
    )
    .join("")}
</div>`;

const html = `<!doctype html>
<!-- Generated by scripts/build-preview.mjs. Do not edit. -->
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>a-theme preview</title>
<link rel="stylesheet" href="./preview.css" />
</head>
<body>
<main class="mx-auto flex max-w-(--page-max-width) flex-col px-(--page-gutter) py-12">
  <header class="flex flex-col gap-3 pb-10">
    <span class="t-label text-ink-muted">a-theme</span>
    <h1 class="t-display text-ink-true">Theme preview</h1>
    <p class="t-lead text-ink-muted">Hairline, light only. Every token, text role, recipe, component class and asset in the library, drawn with the built CSS.</p>
  </header>
  ${section("colors", "Colors", `<div class="grid grid-cols-6 gap-6">${colours}</div>`)}
  ${section("type", "Text roles", `<div class="flex flex-col gap-5">${type}</div>`)}
  ${section("buttons", "Buttons", buttons)}
  ${section("fields", "Fields", fields)}
  ${section("links", "Links and list cards", links)}
  ${section("navigation", "Tabs and navigation", navigation)}
  ${section("status", "Status badges and cards", status)}
  ${section("components", "Component classes", components)}
  ${section("icons", "Icons", `<div class="flex flex-wrap gap-10">${icons}</div>`)}
  ${section("logos", "Logos", logos)}
  ${section("shape", "Radii and shadows", shape)}
</main>
</body>
</html>
`;

mkdirSync(out, { recursive: true });
writeFileSync(join(out, "index.html"), html);
execFileSync(
  join(root, "node_modules", ".bin", "tailwindcss"),
  ["-i", join(out, "preview.src.css"), "-o", join(out, "preview.css")],
  { cwd: root, stdio: "inherit" }
);

// Tailwind inlines the fontsource CSS without rewriting its ./files/ URLs, so
// copy the font files that preview.css asks for next to it.
const css = readFileSync(join(out, "preview.css"), "utf8");
const wanted = new Set([...css.matchAll(/url\(\.\/files\/([^)]+)\)/g)].map((m) => m[1]));
mkdirSync(join(out, "files"), { recursive: true });
for (const pkg of ["inter", "open-sans"]) {
  const dir = join(root, "node_modules", "@fontsource-variable", pkg, "files");
  for (const name of readdirSync(dir)) {
    if (wanted.has(name)) copyFileSync(join(dir, name), join(out, "files", name));
  }
}
