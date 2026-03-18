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
        background: "#0a0a0a",
        foreground: "#ffffff",
        'pagani-black': "#0a0a0a",
        'obsidian': "#050505",
        'pagani-gold': "#D4AF37",
        'bright-gold': "#FFD700",
        'carbon-gray': "#161616",
        gold: {
          DEFAULT: "#D4AF37",
          muted: "#aa8623",
          light: "#f9f1d8",
          shimmer: "#fff7e0",
        },
        zinc: {
          950: "#09090b",
        }
      },
      fontFamily: {
        heading: ["var(--font-heading)", "Orbitron", "sans-serif"],
        body: ["var(--font-body)", "Rajdhani", "sans-serif"],
      },
      transitionTimingFunction: {
        'expo': 'cubic-bezier(0.87, 0, 0.13, 1)',
        'luxury': 'cubic-bezier(0.65, 0, 0.35, 1)',
      },
      letterSpacing: {
        'tightest': '-0.05em',
        'widest': '0.3em',
        'super-wide': '1em',
        'ultra-wide': '1.5em',
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'scanline': 'scanline 8s linear infinite',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        scanline: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(100vh)' }
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-20px)' }
        }
      }
    },
  },
  plugins: [],
};
export default config;
