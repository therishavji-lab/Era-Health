/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          blue: "#12B3E8",
          sky: "#4CC1EA",
          green: "#90CF3C",
          lime: "#B4E06A",
        },
        teal: {
          950: "#0E2625",
          900: "#163E3C",
          800: "#205452",
          700: "#2E726F",
          600: "#3E857F",
          500: "#4D786D",
          100: "#E6F0EE",
          50: "#F2F7F6",
        },
        porcelain: "#FAF8F5",
        linen: "#F3EFEA",
        sand: "#EAE3DA",
        clay: "#C86D51",
        ink: "#152423",
        stone: {
          600: "#556563",
          500: "#6B7B78",
        },
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', "Georgia", "serif"],
        sans: ['"Plus Jakarta Sans"', "system-ui", "sans-serif"],
        mono: ["ui-monospace", "SFMono-Regular", "Menlo", "monospace"],
      },
      letterSpacing: {
        widest2: "0.22em",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        slowzoom: {
          "0%": { transform: "scale(1)" },
          "100%": { transform: "scale(1.08)" },
        },
      },
      animation: {
        marquee: "marquee 48s linear infinite",
        slowzoom: "slowzoom 14s ease-in-out infinite alternate",
      },
    },
  },
  plugins: [],
};
