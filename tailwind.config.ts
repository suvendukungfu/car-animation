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
        background: "#030303",
        foreground: "#f4f4f5",
        gold: {
          DEFAULT: "#d4af37",
          muted: "#aa8623",
          light: "#f9f1d8",
        },
        accent: {
          DEFAULT: "#ffffff",
          muted: "#a1a1aa",
        },
      },
      fontFamily: {
        heading: ["var(--font-heading)", "Inter", "sans-serif"],
        body: ["var(--font-body)", "Inter", "sans-serif"],
      },
      letterSpacing: {
        "ultra-wide": "1em",
      },
    },
  },
  plugins: [],
};
export default config;
