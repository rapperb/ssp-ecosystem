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
        brand: {
          primary: "#1C3B42",   // Azul Marino
          "primary-dark": "#000080",
          accent: "#62BB46",    // Verde Corporativo
          "accent-dark": "#278036",
          "support-blue": "#E0F2F7", // Azul Cielo Pastel
          "support-pink": "#EFB6C8", // Rosa Pastel
        }
      },
    },
  },
  plugins: [],
};
export default config;
