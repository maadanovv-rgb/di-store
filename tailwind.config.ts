import type { Config } from "tailwindcss";

export default {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        milk: {
          50: "#fffaf7",
          100: "#fff7f2",
        },
        powder: {
          100: "#fde8ef",
          200: "#f7d2df",
          300: "#f4c6d7",
          500: "#e7a1bb",
        },
        ink: "#111111",
      },
      boxShadow: {
        soft: "0 8px 30px rgba(17,17,17,0.08)",
      },
    },
  },
  plugins: [],
} satisfies Config;
