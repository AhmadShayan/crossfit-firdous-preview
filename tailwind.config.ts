import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // Crossfit Firdous palette — blood red / asphalt / concrete
        blood: {
          400: "#f43f3f",
          500: "#e11d1d",
          600: "#c01414",
          700: "#9c0d0d",
        },
        asphalt: "#0a0a0a",
        graphite: "#171717",
        concrete: "#2a2a2a",
        steel:    "#3a3a3a",
        bone:     "#f5f5f4",
      },
      fontFamily: {
        display: ['"Oswald"', "Impact", "sans-serif"],
        sans:    ['Inter', 'system-ui', 'sans-serif'],
      },
      animation: {
        "slide-in": "slideIn 0.9s ease-out forwards",
        "glow":     "glow 3s ease-in-out infinite",
        "scroll-x": "scrollX 30s linear infinite",
      },
      keyframes: {
        slideIn: { "0%": { opacity: "0", transform: "translateX(-40px)" }, "100%": { opacity: "1", transform: "translateX(0)" } },
        glow:    { "0%, 100%": { boxShadow: "0 0 20px rgba(225,29,29,0.4)" }, "50%": { boxShadow: "0 0 40px rgba(225,29,29,0.8)" } },
        scrollX: { "0%": { transform: "translateX(0)" }, "100%": { transform: "translateX(-50%)" } },
      },
    },
  },
  plugins: [],
};

export default config;
