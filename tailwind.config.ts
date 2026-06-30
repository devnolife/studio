import type { Config } from "tailwindcss";
import forms from "@tailwindcss/forms";

const config: Config = {
  content: ["./src/**/*.{ts,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        mogoBlue: "#2D68F8",
        mogoBlueDark: "#1E4DB7",
        mogoBlueDeep: "#15327A",
        mogoYellow: "#FFC80B",
        ink: "#0B1E4B",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "SFMono-Regular", "monospace"],
      },
      boxShadow: {
        glow: "0 24px 70px -18px rgba(0,0,0,0.5)",
        card: "0 18px 50px -16px rgba(11,30,75,0.18)",
        soft: "0 8px 30px -10px rgba(11,30,75,0.12)",
      },
      keyframes: {
        float: {
          "0%,100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-14px)" },
        },
        floatSlow: {
          "0%,100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-22px)" },
        },
        spinSlow: { to: { transform: "rotate(360deg)" } },
        blink: { "0%,100%": { opacity: "1" }, "50%": { opacity: "0" } },
      },
      animation: {
        float: "float 5s ease-in-out infinite",
        floatSlow: "floatSlow 7s ease-in-out infinite",
        spinSlow: "spinSlow 26s linear infinite",
        blink: "blink 1.1s step-end infinite",
      },
    },
  },
  plugins: [forms],
};

export default config;
