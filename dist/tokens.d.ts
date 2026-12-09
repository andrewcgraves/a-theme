/**
 * The single source of truth for the theme. `pnpm build` turns this file into
 * dist/theme.css (Tailwind 4), dist/tokens.css (plain CSS variables) and
 * dist/tokens.json. Change a value here, rebuild, and commit dist with it.
 *
 * Values come from andrewcgraves.com (styles/globals.css) as the foundation,
 * with the additions Sparks Effect made in website/src/theme.css.
 */
export declare const color: {
  readonly ink: "#121212";
  readonly "ink-true": "#000000";
  readonly "ink-muted": "#4a4a4f";
  readonly "ink-faint": "#b8b8be";
  readonly white: "#ffffff";
  readonly surface: "#f4f4f5";
  readonly border: "#e5e5e5";
  readonly placeholder: "#d9d9d9";
  readonly coral: "#e1665b";
  readonly apricot: "#ef9261";
  readonly slate: "#1e293b";
  readonly error: "#c2453b";
};
/** Semantic aliases. In CSS these point at the colour variable, not a copy of it. */
export declare const colorAlias: {
  readonly focus: "coral";
  readonly accent: "coral";
};
export declare const font: {
  readonly display: '"Inter Variable", "Inter", system-ui, -apple-system, "Helvetica Neue", Arial, sans-serif';
  readonly body: '"Open Sans Variable", "Open Sans", system-ui, -apple-system, "Helvetica Neue", Arial, sans-serif';
};
/**
 * Tailwind 4 type scale, one step per purpose: each becomes `text-<name>` with
 * its line height, tracking and weight, and css/typography.css turns each into
 * a `t-<name>` role that adds the family. Headings, labels and buttons are set
 * in the display face; reading text in the body face.
 */
export declare const text: {
  readonly display: {
    readonly size: "clamp(36px, 6vw, 64px)";
    readonly lineHeight: "1";
    readonly letterSpacing: "-0.02em";
    readonly fontWeight: "700";
  };
  readonly heading: {
    readonly size: "28px";
    readonly lineHeight: "1.15";
    readonly letterSpacing: "-0.01em";
    readonly fontWeight: "700";
  };
  readonly title: {
    readonly size: "20px";
    readonly lineHeight: "1.2";
    readonly letterSpacing: "-0.01em";
    readonly fontWeight: "700";
  };
  readonly subhead: {
    readonly size: "16px";
    readonly lineHeight: "1.25";
    readonly letterSpacing: "-0.01em";
    readonly fontWeight: "700";
  };
  readonly lead: {
    readonly size: "clamp(18px, 1.6vw, 21px)";
    readonly lineHeight: "1.6";
    readonly fontWeight: "400";
  };
  readonly body: {
    readonly size: "16px";
    readonly lineHeight: "1.65";
    readonly fontWeight: "400";
  };
  readonly small: {
    readonly size: "14px";
    readonly lineHeight: "1.5";
    readonly fontWeight: "400";
  };
  readonly label: {
    readonly size: "12px";
    readonly lineHeight: "1.5";
    readonly letterSpacing: "0.08em";
    readonly fontWeight: "600";
  };
  readonly action: {
    readonly size: "13px";
    readonly lineHeight: "1.5";
    readonly letterSpacing: "0.06em";
    readonly fontWeight: "700";
  };
};
export declare const radius: {
  readonly field: "0.25rem";
  readonly box: "0.5rem";
  readonly card: "0.75rem";
  readonly selector: "1rem";
  readonly pill: "9999px";
};
export declare const shadow: {
  readonly panel: "0 1px 4px rgb(0 0 0 / 20%)";
  readonly bar: "0 -4px 12px rgb(0 0 0 / 6%)";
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
    readonly ink: "#121212";
    readonly "ink-true": "#000000";
    readonly "ink-muted": "#4a4a4f";
    readonly "ink-faint": "#b8b8be";
    readonly white: "#ffffff";
    readonly surface: "#f4f4f5";
    readonly border: "#e5e5e5";
    readonly placeholder: "#d9d9d9";
    readonly coral: "#e1665b";
    readonly apricot: "#ef9261";
    readonly slate: "#1e293b";
    readonly error: "#c2453b";
  };
  readonly colorAlias: {
    readonly focus: "coral";
    readonly accent: "coral";
  };
  readonly font: {
    readonly display: '"Inter Variable", "Inter", system-ui, -apple-system, "Helvetica Neue", Arial, sans-serif';
    readonly body: '"Open Sans Variable", "Open Sans", system-ui, -apple-system, "Helvetica Neue", Arial, sans-serif';
  };
  readonly text: {
    readonly display: {
      readonly size: "clamp(36px, 6vw, 64px)";
      readonly lineHeight: "1";
      readonly letterSpacing: "-0.02em";
      readonly fontWeight: "700";
    };
    readonly heading: {
      readonly size: "28px";
      readonly lineHeight: "1.15";
      readonly letterSpacing: "-0.01em";
      readonly fontWeight: "700";
    };
    readonly title: {
      readonly size: "20px";
      readonly lineHeight: "1.2";
      readonly letterSpacing: "-0.01em";
      readonly fontWeight: "700";
    };
    readonly subhead: {
      readonly size: "16px";
      readonly lineHeight: "1.25";
      readonly letterSpacing: "-0.01em";
      readonly fontWeight: "700";
    };
    readonly lead: {
      readonly size: "clamp(18px, 1.6vw, 21px)";
      readonly lineHeight: "1.6";
      readonly fontWeight: "400";
    };
    readonly body: {
      readonly size: "16px";
      readonly lineHeight: "1.65";
      readonly fontWeight: "400";
    };
    readonly small: {
      readonly size: "14px";
      readonly lineHeight: "1.5";
      readonly fontWeight: "400";
    };
    readonly label: {
      readonly size: "12px";
      readonly lineHeight: "1.5";
      readonly letterSpacing: "0.08em";
      readonly fontWeight: "600";
    };
    readonly action: {
      readonly size: "13px";
      readonly lineHeight: "1.5";
      readonly letterSpacing: "0.06em";
      readonly fontWeight: "700";
    };
  };
  readonly radius: {
    readonly field: "0.25rem";
    readonly box: "0.5rem";
    readonly card: "0.75rem";
    readonly selector: "1rem";
    readonly pill: "9999px";
  };
  readonly shadow: {
    readonly panel: "0 1px 4px rgb(0 0 0 / 20%)";
    readonly bar: "0 -4px 12px rgb(0 0 0 / 6%)";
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
