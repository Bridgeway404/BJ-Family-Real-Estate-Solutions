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
        navy: {
          "50": "#EFF3FA",
          "100": "#D0DCEE",
          "200": "#A1B9DD",
          "300": "#7296CB",
          "400": "#4373BA",
          "500": "#1A2B4A",
          "600": "#152240",
          "700": "#101A32",
          "800": "#0A1122",
          "900": "#050912",
          DEFAULT: "#1A2B4A",
        },
        gold: {
          "50": "#FDF8EC",
          "100": "#FAEECB",
          "200": "#F4DD97",
          "300": "#EDCC63",
          "400": "#E7BB2F",
          "500": "#C4961B",
          "600": "#A07B16",
          "700": "#7C6011",
          "800": "#58450C",
          "900": "#342A07",
          DEFAULT: "#C4961B",
        },
        cream: {
          DEFAULT: "#F8F5F0",
          dark: "#EDE8E0",
        },
        charcoal: {
          DEFAULT: "#2D3748",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        serif: ["var(--font-lora)", "Georgia", "serif"],
      },
    },
  },
  plugins: [],
};

export default config;
