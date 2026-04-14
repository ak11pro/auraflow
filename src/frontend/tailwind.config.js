import typography from "@tailwindcss/typography";
import containerQueries from "@tailwindcss/container-queries";
import animate from "tailwindcss-animate";

/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ["class"],
  content: ["index.html", "src/**/*.{js,ts,jsx,tsx,html,css}"],
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: { "2xl": "1400px" },
    },
    extend: {
      colors: {
        border: "oklch(var(--border))",
        input: "oklch(var(--input))",
        ring: "oklch(var(--ring) / <alpha-value>)",
        background: "oklch(var(--background))",
        foreground: "oklch(var(--foreground))",
        primary: {
          DEFAULT: "oklch(var(--primary) / <alpha-value>)",
          foreground: "oklch(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "oklch(var(--secondary) / <alpha-value>)",
          foreground: "oklch(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "oklch(var(--destructive) / <alpha-value>)",
          foreground: "oklch(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "oklch(var(--muted) / <alpha-value>)",
          foreground: "oklch(var(--muted-foreground) / <alpha-value>)",
        },
        accent: {
          DEFAULT: "oklch(var(--accent) / <alpha-value>)",
          foreground: "oklch(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "oklch(var(--popover))",
          foreground: "oklch(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "oklch(var(--card))",
          foreground: "oklch(var(--card-foreground))",
        },
        chart: {
          1: "oklch(var(--chart-1))",
          2: "oklch(var(--chart-2))",
          3: "oklch(var(--chart-3))",
          4: "oklch(var(--chart-4))",
          5: "oklch(var(--chart-5))",
        },
        sidebar: {
          DEFAULT: "oklch(var(--sidebar))",
          foreground: "oklch(var(--sidebar-foreground))",
          primary: "oklch(var(--sidebar-primary))",
          "primary-foreground": "oklch(var(--sidebar-primary-foreground))",
          accent: "oklch(var(--sidebar-accent))",
          "accent-foreground": "oklch(var(--sidebar-accent-foreground))",
          border: "oklch(var(--sidebar-border))",
          ring: "oklch(var(--sidebar-ring))",
        },
      },
      fontFamily: {
        display: ["Poppins", "var(--font-display)", "sans-serif"],
        body: ["Inter", "var(--font-body)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
        "2xl": "20px",
        "3xl": "24px",
      },
      boxShadow: {
        xs: "0 1px 2px 0 rgba(0,0,0,0.05)",
        subtle: "0 2px 8px rgba(0,0,0,0.3)",
        glow: "0 0 20px oklch(0.62 0.22 270 / 0.4), 0 0 40px oklch(0.62 0.22 270 / 0.2)",
        "glow-accent": "0 0 20px oklch(0.68 0.21 188 / 0.4), 0 0 40px oklch(0.68 0.21 188 / 0.2)",
        "glow-sm": "0 0 12px oklch(0.62 0.22 270 / 0.35)",
        "glow-lg": "0 0 40px oklch(0.62 0.22 270 / 0.5), 0 0 80px oklch(0.62 0.22 270 / 0.2)",
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
        "pulse-glow": {
          "0%, 100%": { opacity: "0.7", boxShadow: "0 0 20px oklch(0.62 0.22 270 / 0.3)" },
          "50%": { opacity: "1", boxShadow: "0 0 40px oklch(0.62 0.22 270 / 0.6)" },
        },
        "float": {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-8px)" },
        },
        "breathing": {
          "0%, 100%": { transform: "scale(0.97)" },
          "50%": { transform: "scale(1.04)" },
        },
        "wave": {
          "0%": { transform: "translateX(0) rotate(0deg)" },
          "50%": { transform: "translateX(4px) rotate(5deg)" },
          "100%": { transform: "translateX(0) rotate(0deg)" },
        },
        "orbit": {
          "0%": { transform: "rotate(0deg) translateX(60px) rotate(0deg)" },
          "100%": { transform: "rotate(360deg) translateX(60px) rotate(-360deg)" },
        },
        "blink": {
          "0%, 90%, 100%": { scaleY: "1" },
          "95%": { scaleY: "0.05" },
        },
        "eyes-close": {
          "0%": { scaleY: "1" },
          "100%": { scaleY: "0.05" },
        },
        "eyes-open": {
          "0%": { scaleY: "0.05" },
          "100%": { scaleY: "1" },
        },
        "particle-float": {
          "0%, 100%": { transform: "translateY(0) translateX(0) scale(1)", opacity: "0.4" },
          "33%": { transform: "translateY(-12px) translateX(6px) scale(1.1)", opacity: "0.8" },
          "66%": { transform: "translateY(-6px) translateX(-4px) scale(0.9)", opacity: "0.6" },
        },
        "xp-fill": {
          "0%": { width: "0%" },
          "100%": { width: "var(--xp-target)" },
        },
        "streak-pulse": {
          "0%, 100%": { transform: "scale(1)", filter: "brightness(1)" },
          "50%": { transform: "scale(1.15)", filter: "brightness(1.3)" },
        },
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "scale-in": {
          "0%": { opacity: "0", transform: "scale(0.8)" },
          "100%": { opacity: "1", transform: "scale(1)" },
        },
        "spin-slow": {
          "0%": { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(360deg)" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        "pulse-glow": "pulse-glow 2s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "float": "float 3s ease-in-out infinite",
        "breathing": "breathing 2.5s ease-in-out infinite",
        "wave": "wave 0.6s ease-in-out infinite",
        "orbit": "orbit 4s linear infinite",
        "blink": "blink 3s ease-in-out infinite",
        "eyes-close": "eyes-close 0.2s ease-in-out forwards",
        "eyes-open": "eyes-open 0.2s ease-in-out forwards",
        "particle-float": "particle-float 6s ease-in-out infinite",
        "xp-fill": "xp-fill 1s cubic-bezier(0.34, 1.56, 0.64, 1) forwards",
        "streak-pulse": "streak-pulse 1.5s ease-in-out infinite",
        "fade-up": "fade-up 0.5s ease-out forwards",
        "scale-in": "scale-in 0.3s cubic-bezier(0.34, 1.56, 0.64, 1) forwards",
        "spin-slow": "spin-slow 8s linear infinite",
      },
      spacing: {
        "18": "4.5rem",
        "22": "5.5rem",
      },
    },
  },
  plugins: [typography, containerQueries, animate],
};
