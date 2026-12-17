import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        "neon-blue": "#00f3ff",
        "neon-purple": "#bc13fe",
        "neon-pink": "#ff0055",
        "bg-dark": "#050505",
      }
    },
  },
  plugins: [],
};

export default config;
