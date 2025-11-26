import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#9d4edd",
        secondary: "var(--color-secondary-base)",
        success: "var(--color-success-base)",
      },
    },
  },
  plugins: [],
};

export default config;
