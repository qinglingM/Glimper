import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#0f172a",
        bone: "#f8f5f2",
        ember: "#dc2626",
        mist: "#94a3b8",
        tide: "#0f766e"
      }
    }
  },
  plugins: []
};

export default config;
