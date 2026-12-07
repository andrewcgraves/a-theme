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
  <h2 class="t-h2 text-ink-true">${title}</h2>
  ${body}
</section>`;
}

function label(text) {
  return `<span class="t-eyebrow text-ink-muted">${esc(text)}</span>`;
}

const colours = Object.entries(tokens.color)
  .map(
    ([name, value]) => `
  <figure class="flex flex-col gap-2">
    <div class="h-16 w-full rounded-box border border-border" style="background: var(--color-${name})"></div>
    <figcaption class="flex flex-col">
      <span class="t-subhead text-ink">${name}</span>
      <span class="t-meta text-ink-muted">${value}</span>
    </figcaption>
  </figure>`
  )
  .join("");

const roles = [
  ["t-display", "Travel further by rail"],
  ["t-h2", "Section heading"],
  ["t-h3", "Smaller heading"],
  ["t-card-title", "Card or row title"],
  ["t-subhead", "Small bold heading"],
  ["t-wordmark", "Sparks Effect"],
  ["t-lead", "An intro paragraph that sets up the page in a sentence or two."],
  ["t-body", "Body copy for everything else. It reads at 16px with generous leading."],
  ["t-field", "Typed value in a field"],
  ["t-meta", "Small upright detail, like a date"],
  ["t-note", "A small italic caption under a figure"],
  ["t-error", "Something went wrong with that request."],
  ["t-eyebrow", "Eyebrow label"],
  ["t-action", "Button text"],
  ["t-tag", "Tag"],
];
const type = roles
  .map(
    ([role, sample]) => `
  <div class="grid grid-cols-[9rem_1fr] items-baseline gap-6">
    ${label(role)}
    <span class="${role} ${role === "t-error" ? "" : "text-ink"}">${sample}</span>
  </div>`
  )
  .join("");

const buttons = `
<div class="flex flex-wrap items-center gap-4">
  <button class="${recipes.PRIMARY_BUTTON_CLASS}">Primary</button>
  <button class="${recipes.PRIMARY_BUTTON_CLASS}" disabled>Disabled</button>
  <button class="${recipes.SECONDARY_BUTTON_CLASS}">Secondary</button>
  <button class="${recipes.TOGGLE_BUTTON_CLASS}" aria-pressed="false">Toggle off</button>
  <button class="${recipes.TOGGLE_BUTTON_CLASS}" aria-pressed="true">Toggle on</button>
  <button class="${recipes.DESTRUCTIVE_BUTTON_CLASS}">Delete</button>
</div>
<div class="flex flex-wrap items-center gap-4">
  <span class="rounded-field border px-3 py-1.5 t-field ${recipes.SELECTED_CHOICE_CLASS}">Selected choice</span>
</div>`;

const fields = `
<div class="grid max-w-xl grid-cols-2 gap-6">
  <label class="${recipes.FIELD_LABEL_CLASS}">Station
    <input class="${recipes.FIELD_INPUT_CLASS}" value="Union Station" />
  </label>
  <label class="${recipes.FIELD_LABEL_CLASS}">Minutes
    <input class="${recipes.FIELD_INPUT_CLASS}" placeholder="30" />
  </label>
</div>`;

const links = `
<div class="flex flex-col gap-4">
  <div class="flex gap-6">
    <a href="#links" class="${recipes.ACTION_LINK_CLASS}">Action link</a>
    <a href="#links" class="${recipes.ACTION_LINK_CLASS}">Another</a>
  </div>
  <p class="t-body text-ink-muted">Body text with an <a href="#links" class="${recipes.INLINE_LINK_CLASS}">inline link</a> in it.</p>
  <div class="grid max-w-xl grid-cols-2 gap-4">
    <a href="#links" class="${recipes.LIST_CARD_LINK_CLASS}"><span class="t-subhead">List card link</span><span class="t-meta text-ink-muted">A detail line</span></a>
    <div class="${recipes.LIST_CARD_FRAME_CLASS}"><span class="t-subhead">List card frame</span><span class="t-meta text-ink-muted">Not a link</span></div>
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
    <figcaption class="t-meta text-ink-muted">${file}</figcaption>
  </figure>`
  )
  .join("");

const logos = `
<div class="flex flex-wrap items-end gap-10">
  <figure class="flex flex-col gap-2"><span class="block w-16">${svg("logos/ag-mark.svg")}</span><figcaption class="t-meta text-ink-muted">ag-mark.svg</figcaption></figure>
  <figure class="flex flex-col gap-2"><img class="size-16" src="../assets/logos/ag-mark-64.png" alt="" /><figcaption class="t-meta text-ink-muted">ag-mark-64.png</figcaption></figure>
  <figure class="flex flex-col gap-2"><img class="size-8" src="../assets/logos/favicon.ico" alt="" /><figcaption class="t-meta text-ink-muted">favicon.ico</figcaption></figure>
  <figure class="flex flex-col gap-2"><img class="size-32" src="../assets/logos/ag-logo-large-dark.svg" alt="" /><figcaption class="t-meta text-ink-muted">ag-logo-large-dark.svg</figcaption></figure>
</div>`;

const shape = `
<div class="flex flex-wrap gap-8">
  ${Object.keys(tokens.radius)
    .map(
      (r) =>
        `<figure class="flex flex-col gap-2"><div class="size-20 rounded-${r} bg-surface border border-border"></div><figcaption class="t-meta text-ink-muted">rounded-${r}</figcaption></figure>`
    )
    .join("")}
  ${Object.keys(tokens.shadow)
    .map(
      (s) =>
        `<figure class="flex flex-col gap-2"><div class="size-20 rounded-box bg-white shadow-${s}"></div><figcaption class="t-meta text-ink-muted">shadow-${s}</figcaption></figure>`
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
    <span class="t-eyebrow text-ink-muted">a-theme</span>
    <h1 class="t-display text-ink-true">Theme preview</h1>
    <p class="t-lead text-ink-muted">Every token, text role, recipe, component class and asset in the library, drawn with the built CSS.</p>
  </header>
  ${section("colors", "Colours", `<div class="grid grid-cols-6 gap-6">${colours}</div>`)}
  ${section("type", "Text roles", `<div class="flex flex-col gap-5">${type}</div>`)}
  ${section("buttons", "Buttons", buttons)}
  ${section("fields", "Fields", fields)}
  ${section("links", "Links and list cards", links)}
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
