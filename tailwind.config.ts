import type { Config } from "tailwindcss";

/**
 * Brand tokens also live as CSS variables in src/app/globals.css.
 * #009DE0 is the brand blue. White text on that exact hex is about 3:1,
 * so buttons and text links use primary-strong (same hue, darkened for WCAG AA).
 * Decorative fills, icon wells, and accents stay on the exact brand blue.
 */
const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        primary: "var(--color-primary)",
        "primary-strong": "var(--color-primary-strong)",
        "primary-strong-hover": "var(--color-primary-strong-hover)",
        ink: "var(--color-ink)",
        surface: "var(--color-surface)",
        muted: "var(--color-muted)",
      },
      boxShadow: {
        soft: "var(--shadow-soft)",
      },
      fontFamily: {
        sans: [
          "var(--font-plus-jakarta)",
          "Inter",
          "ui-sans-serif",
          "system-ui",
          "sans-serif",
        ],
      },
    },
  },
};

export default config;
