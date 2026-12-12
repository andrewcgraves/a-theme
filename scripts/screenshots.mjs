// Screenshots each section of preview/index.html into docs/screenshots/.
// Run `pnpm preview` first. Needs a Chromium that Playwright can find.
import { mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { chromium } from "playwright";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const shots = join(root, "docs", "screenshots");
const sections = [
  "colors",
  "type",
  "buttons",
  "fields",
  "links",
  "navigation",
  "status",
  "components",
  "icons",
  "logos",
  "shape",
];

mkdirSync(shots, { recursive: true });
const browser = await chromium.launch();
const page = await browser.newPage({
  viewport: { width: 1280, height: 900 },
  deviceScaleFactor: 2,
});
await page.goto(pathToFileURL(join(root, "preview", "index.html")).href);
await page.evaluate(() => document.fonts.ready);

const families = await page.evaluate(() =>
  [...document.fonts].filter((f) => f.status === "loaded").map((f) => f.family)
);
for (const family of ["Inter Variable", "Open Sans Variable"]) {
  if (!families.some((f) => f.replaceAll('"', "") === family)) {
    throw new Error(`${family} did not load; loaded: ${families.join(", ")}`);
  }
}

await page.screenshot({ path: join(shots, "overview.png"), fullPage: true });
for (const id of sections) {
  // Show the field focus style, and the nav pill's current state is already on.
  if (id === "fields") await page.focus("#fields label:nth-child(2) input");
  else await page.locator("body").click({ position: { x: 1, y: 1 } });
  await page.locator(`#${id}`).screenshot({ path: join(shots, `${id}.png`) });
}
await browser.close();
console.log(`Wrote ${sections.length + 1} screenshots to docs/screenshots/`);
