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
        cream: "#F5F0E8",
        "cream-dark": "#EDE8DC",
        forest: "#1C3A2B",
        "forest-light": "#2A5240",
        pickle: "#D4E157",
        "pickle-dark": "#BDD139",
        "yellow-accent": "#F5C842",
        "warm-white": "#FDFAF4",
      },
      fontFamily: {
        display: ["'Bebas Neue'", "sans-serif"],
        marker:  ["'Permanent Marker'", "cursive"],
        body:    ["'Nunito'", "sans-serif"],
      },
      fontWeight: {
        "600": "600",
        "700": "700",
        "800": "800",
        "900": "900",
      },
      borderWidth: {
        "3": "3px",
      },
    },
  },
  plugins: [],
};

export default config;
