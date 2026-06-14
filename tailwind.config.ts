import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{ts,tsx}",
    "./src/components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        surface: "var(--surface)",
        "surface-muted": "var(--surface-muted)",
        primary: "var(--primary)",
        "primary-hover": "var(--primary-hover)",
        secondary: "var(--secondary)",
        accent: "var(--accent)",
        "text-muted": "var(--text-muted)",
        "text-soft": "var(--text-soft)",
        blacktop: "var(--color-blacktop)",
      },
      fontFamily: {
        heading: "var(--font-heading)",
        body: "var(--font-body)",
        label: "var(--font-label)",
      },
      boxShadow: {
        stage: "var(--shadow-stage)",
        glow: "var(--shadow-glow)",
      },
      borderRadius: {
        kjmSm: "var(--radius-sm)",
        kjmMd: "var(--radius-md)",
        kjmLg: "var(--radius-lg)",
        kjmXl: "var(--radius-xl)",
      },
    },
  },
  plugins: [],
};

export default config;
