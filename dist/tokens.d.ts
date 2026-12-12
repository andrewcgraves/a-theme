/**
 * The single source of truth for the theme. `pnpm build` turns this file into
 * dist/theme.css (Tailwind 4), dist/tokens.css (plain CSS variables) and
 * dist/tokens.json. Change a value here, rebuild, and commit dist with it.
 *
 * The look is Hairline (v0.2.0): andrewcgraves.com's ink, white, coral, Inter
 * and Open Sans, with grey fills traded for 1px lines, 32px controls and
 * sentence-case labels and buttons. Light only. Sparks Effect's additions
 * (type roles, error and faint ink, shadows, recipes) carry over.
 */
export declare const color: {
  readonly ink: "#111113";
  readonly "ink-true": "#000000";
  readonly "ink-muted": "#5b5b63";
  readonly "ink-faint": "#a1a1aa";
  readonly white: "#ffffff";
  readonly surface: "#fafafa";
  readonly border: "#ececee";
  readonly "border-strong": "#dcdce0";
  readonly placeholder: "#d9d9d9";
  readonly coral: "#e1665b";
  readonly apricot: "#ef9261";
  readonly slate: "#1e293b";
  readonly error: "#b8473d";
};
/** Semantic aliases. In CSS these point at the colour variable, not a copy of it. */
export declare const colorAlias: {
  readonly primary: "ink";
  readonly focus: "coral";
  readonly accent: "coral";
};
export declare const font: {
  readonly display: '"Inter Variable", "Inter", system-ui, -apple-system, "Helvetica Neue", Arial, sans-serif';
  readonly body: '"Open Sans Variable", "Open Sans", system-ui, -apple-system, "Helvetica Neue", Arial, sans-serif';
  readonly mono: 'ui-monospace, "SF Mono", Menlo, Consolas, "Liberation Mono", monospace';
};
/**
 * Tailwind 4 type scale, one step per purpose: each becomes `text-<name>` with
 * its line height, tracking and weight, and css/typography.css turns each into
 * a `t-<name>` role that adds the family. Headings, labels and buttons are set
 * in the display face; reading text in the body face.
 */
export declare const text: {
  readonly display: {
    readonly size: "clamp(36px, 5vw, 56px)";
    readonly lineHeight: "1";
    readonly letterSpacing: "-0.035em";
    readonly fontWeight: "600";
  };
  readonly heading: {
    readonly size: "24px";
    readonly lineHeight: "1.2";
    readonly letterSpacing: "-0.02em";
    readonly fontWeight: "600";
  };
  readonly title: {
    readonly size: "16px";
    readonly lineHeight: "1.3";
    readonly letterSpacing: "-0.01em";
    readonly fontWeight: "600";
  };
  readonly subhead: {
    readonly size: "14px";
    readonly lineHeight: "1.4";
    readonly letterSpacing: "-0.01em";
    readonly fontWeight: "600";
  };
  readonly lead: {
    readonly size: "18px";
    readonly lineHeight: "1.55";
    readonly fontWeight: "400";
  };
  readonly body: {
    readonly size: "15px";
    readonly lineHeight: "1.6";
    readonly fontWeight: "400";
  };
  readonly small: {
    readonly size: "13px";
    readonly lineHeight: "1.5";
    readonly fontWeight: "400";
  };
  readonly label: {
    readonly size: "12px";
    readonly lineHeight: "1.5";
    readonly fontWeight: "500";
  };
  readonly action: {
    readonly size: "13px";
    readonly lineHeight: "1.5";
    readonly fontWeight: "500";
  };
};
/** Three corners: controls, cards and panels, and fully round pills and dots. */
export declare const radius: {
  readonly field: "0.375rem";
  readonly card: "0.625rem";
  readonly pill: "9999px";
};
/**
 * Hairline draws edges with 1px lines, not shadows. The one shadow is for
 * what floats above the page, such as menus and popovers.
 */
export declare const shadow: {
  readonly panel: "0 1px 4px rgb(0 0 0 / 20%)";
};
export declare const ease: {
  readonly smooth: "cubic-bezier(0.2, 0.8, 0.2, 1)";
};
/** Page layout and focus ring. Plain custom properties on :root, not Tailwind theme keys. */
export declare const layout: {
  readonly "page-gutter": "clamp(16px, 7vw, 88px)";
  readonly "page-padding": "32px var(--page-gutter) 96px";
  readonly "page-max-width": "1400px";
  readonly "prose-max-width": "680px";
  readonly "header-height": "88px";
  readonly "focus-ring-width": "2px";
  readonly "focus-ring-offset": "3px";
};
export declare const tokens: {
  readonly color: {
    readonly ink: "#111113";
    readonly "ink-true": "#000000";
    readonly "ink-muted": "#5b5b63";
    readonly "ink-faint": "#a1a1aa";
    readonly white: "#ffffff";
    readonly surface: "#fafafa";
    readonly border: "#ececee";
    readonly "border-strong": "#dcdce0";
    readonly placeholder: "#d9d9d9";
    readonly coral: "#e1665b";
    readonly apricot: "#ef9261";
    readonly slate: "#1e293b";
    readonly error: "#b8473d";
  };
  readonly colorAlias: {
    readonly primary: "ink";
    readonly focus: "coral";
    readonly accent: "coral";
  };
  readonly font: {
    readonly display: '"Inter Variable", "Inter", system-ui, -apple-system, "Helvetica Neue", Arial, sans-serif';
    readonly body: '"Open Sans Variable", "Open Sans", system-ui, -apple-system, "Helvetica Neue", Arial, sans-serif';
    readonly mono: 'ui-monospace, "SF Mono", Menlo, Consolas, "Liberation Mono", monospace';
  };
  readonly text: {
    readonly display: {
      readonly size: "clamp(36px, 5vw, 56px)";
      readonly lineHeight: "1";
      readonly letterSpacing: "-0.035em";
      readonly fontWeight: "600";
    };
    readonly heading: {
      readonly size: "24px";
      readonly lineHeight: "1.2";
      readonly letterSpacing: "-0.02em";
      readonly fontWeight: "600";
    };
    readonly title: {
      readonly size: "16px";
      readonly lineHeight: "1.3";
      readonly letterSpacing: "-0.01em";
      readonly fontWeight: "600";
    };
    readonly subhead: {
      readonly size: "14px";
      readonly lineHeight: "1.4";
      readonly letterSpacing: "-0.01em";
      readonly fontWeight: "600";
    };
    readonly lead: {
      readonly size: "18px";
      readonly lineHeight: "1.55";
      readonly fontWeight: "400";
    };
    readonly body: {
      readonly size: "15px";
      readonly lineHeight: "1.6";
      readonly fontWeight: "400";
    };
    readonly small: {
      readonly size: "13px";
      readonly lineHeight: "1.5";
      readonly fontWeight: "400";
    };
    readonly label: {
      readonly size: "12px";
      readonly lineHeight: "1.5";
      readonly fontWeight: "500";
    };
    readonly action: {
      readonly size: "13px";
      readonly lineHeight: "1.5";
      readonly fontWeight: "500";
    };
  };
  readonly radius: {
    readonly field: "0.375rem";
    readonly card: "0.625rem";
    readonly pill: "9999px";
  };
  readonly shadow: {
    readonly panel: "0 1px 4px rgb(0 0 0 / 20%)";
  };
  readonly ease: {
    readonly smooth: "cubic-bezier(0.2, 0.8, 0.2, 1)";
  };
  readonly layout: {
    readonly "page-gutter": "clamp(16px, 7vw, 88px)";
    readonly "page-padding": "32px var(--page-gutter) 96px";
    readonly "page-max-width": "1400px";
    readonly "prose-max-width": "680px";
    readonly "header-height": "88px";
    readonly "focus-ring-width": "2px";
    readonly "focus-ring-offset": "3px";
  };
};
export type ColorName = keyof typeof color | keyof typeof colorAlias;
export type TextName = keyof typeof text;
