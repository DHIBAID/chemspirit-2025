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
        "light-shades": "#f8f8f8",
        "light-accent": "#35aea5",
        "main-brand": "#85BD58",
        "dark-accent": "#198cc4",
        "dark-shades": "#211e35",
        // Alternative naming without hyphens for easier usage
        lightshades: "#f8f8f8",
        lightaccent: "#35aea5",
        mainbrand: "#85BD58",
        darkaccent: "#198cc4",
        darkshades: "#211e35",
      },
    },
  },
  plugins: [],
};

export default config;
