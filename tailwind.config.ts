import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          blue: "#0047AB",
          darkBlue: "#002D6B",
          cyan: "#00B4D8",
          orange: "#F97316",
          red: "#DC2626",
          yellow: "#FACC15",
          dark: "#0F172A",
          light: "#F8FAFC",
          success: "#16A34A",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
