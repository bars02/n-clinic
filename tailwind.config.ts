import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-cairo)", "sans-serif"],
      },
      colors: {
        primary: {
          DEFAULT: "#1a365d",
          light: "#2a4a75",
          dark: "#0f233f",
        },
        secondary: {
          DEFAULT: "#8ba4b5",
          light: "#a7bdcb",
          dark: "#708c9d",
        },
      },
    },
  },
  plugins: [],
};
export default config;
