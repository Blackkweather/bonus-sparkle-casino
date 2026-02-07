import type { Config } from "tailwindcss";
import tailwindcssAnimate from "tailwindcss-animate";
import tailwindTypography from "@tailwindcss/typography";

export default {
  darkMode: ["class"],
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      colors: {
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        "casino-purple": "hsl(var(--casino-purple))",
        "casino-gold": "hsl(var(--casino-gold))",
        "casino-green": "hsl(var(--casino-green))",
        "casino-red": "hsl(var(--casino-red))",
        "casino-navy": "hsl(var(--casino-navy))",
        "electric-purple": "#8B5CF6",
        "lightning-gold": "#FBBF24",
        "neon-cyan": "#06B6D4",
        "jackpot-green": "#10B981",
        "vip-red": "#EF4444",
        "dark-bg": "#0a0a0a",
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        display: ["Inter", "system-ui", "sans-serif"],
        accent: ["Space Grotesk", "system-ui", "sans-serif"],
        hero: ["Bebas Neue", "Oswald", "system-ui", "sans-serif"],
      },
      backgroundImage: {
        "gradient-volt-primary": "linear-gradient(135deg, #8B5CF6 0%, #FBBF24 100%)",
        "gradient-volt-electric": "linear-gradient(90deg, #06B6D4 0%, #8B5CF6 50%, #EF4444 100%)",
        "gradient-volt-ambient": "radial-gradient(circle at 50% 0%, rgba(139, 92, 246, 0.3), transparent 50%)",
      },
    },
  },
  plugins: [tailwindcssAnimate, tailwindTypography],
} satisfies Config;
