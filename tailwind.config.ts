import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        navy: {
          DEFAULT: "var(--color-navy, #0B2545)",
          dark: "var(--color-navy-dark, #07192F)",
          light: "var(--color-navy-light, #134074)",
        },
        crimson: {
          DEFAULT: "var(--color-crimson, #D90429)",
          hover: "var(--color-crimson-hover, #B30322)",
          light: "var(--color-crimson-light, #FDF0F2)",
        },
        slate: {
          marine: "var(--color-slate-marine, #134074)",
          soft: "var(--color-slate-soft, #EEF4F8)",
          muted: "var(--color-slate-muted, #64748B)",
        },
        surface: {
          light: "var(--color-surface-light, #F8F9FA)",
          card: "var(--color-surface-card, #FFFFFF)",
          border: "var(--color-surface-border, #E2E8F0)",
        },
      },
      fontFamily: {
        sans: ["system-ui", "-apple-system", "BlinkMacSystemFont", "Segoe UI", "Roboto", "Helvetica Neue", "Arial", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
