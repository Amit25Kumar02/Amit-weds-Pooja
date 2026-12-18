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
        primary: "var(--theme-primary)",
        "primary-dark": "var(--theme-primary-dark)",
        "primary-light": "var(--theme-primary-light)",
        accent: "var(--theme-accent)",
        "accent-light": "var(--theme-accent-light)",
        surface: "var(--theme-surface)",
        "surface-alt": "var(--theme-surface-alt)",
        ink: "var(--theme-ink)",
        "ink-muted": "var(--theme-ink-muted)",
        border: "var(--theme-border)",
        secondary: "var(--theme-secondary)",
      },
      fontFamily: {
        script: ["var(--font-great-vibes)", "cursive"],
        display: ["var(--font-cinzel-decorative)", "serif"],
        serif: ["var(--font-cormorant-garamond)", "serif"],
        sans: ["var(--font-poppins)", "sans-serif"],
        hindi: ["var(--font-tiro-devanagari)", "serif"],
      },
      keyframes: {
        shimmer: {
          "0%": { backgroundPosition: "-200% center" },
          "100%": { backgroundPosition: "200% center" },
        },
        floatSlow: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-8px)" },
        },
        flameFlicker: {
          "0%, 100%": { transform: "scaleY(1) scaleX(1)", opacity: "0.95" },
          "25%": { transform: "scaleY(1.08) scaleX(0.94)", opacity: "1" },
          "50%": { transform: "scaleY(0.95) scaleX(1.04)", opacity: "0.9" },
          "75%": { transform: "scaleY(1.05) scaleX(0.97)", opacity: "1" },
        },
        spinSlow: {
          "0%": { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(360deg)" },
        },
      },
      animation: {
        shimmer: "shimmer 5s linear infinite",
        "float-slow": "floatSlow 4s ease-in-out infinite",
        flame: "flameFlicker 1.8s ease-in-out infinite",
        "spin-slow": "spinSlow 40s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
