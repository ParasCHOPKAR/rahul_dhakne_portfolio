import type { Config } from "tailwindcss";

const withAlpha = (varName: string) => `rgb(var(${varName}) / <alpha-value>)`;

const config: Config = {
  darkMode: "class",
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
        luxury: {
          950: withAlpha("--luxury-950"),
          900: withAlpha("--luxury-900"),
          850: withAlpha("--luxury-850"),
          800: withAlpha("--luxury-800"),
          700: withAlpha("--luxury-700"),
          600: withAlpha("--luxury-600"),
          500: withAlpha("--luxury-500"),
          muted: withAlpha("--luxury-muted"),
          light: withAlpha("--luxury-light"),
        },
        gold: {
          50: withAlpha("--gold-50"),
          100: withAlpha("--gold-100"),
          200: withAlpha("--gold-200"),
          300: withAlpha("--gold-300"),
          400: withAlpha("--gold-400"),
          500: withAlpha("--gold-500"),
          600: withAlpha("--gold-600"),
          700: withAlpha("--gold-700"),
          800: withAlpha("--gold-800"),
          900: withAlpha("--gold-900"),
          950: withAlpha("--gold-950"),
        },
        champagne: {
          light: withAlpha("--champagne-light"),
          DEFAULT: withAlpha("--champagne"),
          dark: withAlpha("--champagne-dark"),
        },
        espresso: {
          light: withAlpha("--espresso-light"),
          DEFAULT: withAlpha("--espresso"),
          dark: withAlpha("--espresso-dark"),
        },
        tilak: {
          DEFAULT: withAlpha("--tilak"),
          dark: withAlpha("--tilak-dark"),
        },
        photo: {
          scrim: withAlpha("--photo-scrim"),
          eyebrow: withAlpha("--photo-eyebrow"),
          title: withAlpha("--photo-title"),
          sub: withAlpha("--photo-sub"),
        },
      },
      fontFamily: {
        serif: ["var(--font-playfair)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      backgroundImage: {
        "gold-gradient": "var(--bg-gold-gradient)",
        "gold-shimmer": "var(--bg-gold-shimmer)",
        "radial-gold": "var(--bg-radial-gold)",
        "dark-gradient": "var(--bg-dark-gradient)",
      },
      boxShadow: {
        "gold-subtle": "var(--shadow-gold-subtle)",
        "gold-hover": "var(--shadow-gold-hover)",
        "luxury-card": "var(--shadow-luxury-card)",
      },
      animation: {
        "pulse-slow": "pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "float": "float 6s ease-in-out infinite",
        "shimmer": "shimmer 2.5s infinite",
        "marquee": "marquee 38s linear infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
        shimmer: {
          "100%": { transform: "translateX(100%)" },
        },
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
