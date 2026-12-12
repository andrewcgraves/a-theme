import { execFileSync } from "node:child_process";
import { mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { beforeAll, describe, expect, it } from "vitest";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const output = join(root, "test", ".out", "app.css");
let css = "";

beforeAll(() => {
  mkdirSync(dirname(output), { recursive: true });
  execFileSync(
    join(root, "node_modules", ".bin", "tailwindcss"),
    ["-i", join(root, "test", "fixtures", "app.css"), "-o", output],
    { cwd: root, stdio: "pipe" }
  );
  css = readFileSync(output, "utf8");
}, 60_000);

describe("dist/theme.css in a Tailwind 4 build", () => {
  it("emits every theme variable, used or not", () => {
    expect(css).toContain("--color-coral: #e1665b");
    expect(css).toContain("--color-focus: var(--color-coral)");
    expect(css).toContain("--color-border-strong: #dcdce0");
    expect(css).toContain("--color-primary: var(--color-ink)");
    expect(css).toContain("--radius-field: 0.375rem");
    expect(css).toContain("--page-gutter: clamp(16px, 7vw, 88px)");
  });

  it("emits the text roles without an app using them", () => {
    for (const role of ["t-display", "t-heading", "t-title", "t-label", "t-action", "t-small"]) {
      expect(css).toContain(`.${role} {`);
    }
  });

  it("generates the classes the recipes use, from inside the package", () => {
    expect(css).toContain(".aria-pressed\\:bg-coral\\/8");
    expect(css).toContain(".border-border-strong");
    expect(css).toContain(".line-through");
    expect(css).toContain(".pointer-coarse\\:min-h-11");
    expect(css).toContain(".t-action {");
    expect(css).toContain(".rounded-\\(--radius-field\\)");
    expect(css).toContain(".rounded-\\(--radius-card\\)");
  });

  it("resolves the self-hosted fonts", () => {
    expect(css).toContain("font-family: 'Inter Variable'");
    expect(css).toContain("font-family: 'Open Sans Variable'");
  });

  it("keeps the shared component classes", () => {
    for (const name of [".nav-pill", ".arrow-link", ".logo-triangle", ".skeleton"]) {
      expect(css).toContain(name);
    }
  });
});
