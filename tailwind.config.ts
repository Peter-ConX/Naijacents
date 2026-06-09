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
        naija: {
          white: "#FFFFFF",
          page: "#F5F5F0",
          charcoal: "#1C1C1C",
          muted: "#6B6B6B",
          green: "#0F6E56",
          gold: "#C9A84C",
          border: "#E5E5E0",
        },
      },
      fontFamily: {
        sans: ["var(--font-dm-sans)", "system-ui", "sans-serif"],
      },
      lineHeight: {
        body: "1.75",
      },
      maxWidth: {
        article: "680px",
        narrow: "640px",
      },
      keyframes: {
        ticker: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
      animation: {
        ticker: "ticker 40s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
