/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./privacy.html", "./terms.html", "./refund.html"],
  theme: {
    extend: {
      colors: {
        bg: "#050606",
        surface: "#181B1A",
        elevated: "#232826",
        line: "#323835",
        ink: "#F5F3EF",
        muted: "#B2B8B2",
        gold: "#C8FF00",
        ok: "#34C77B",
        danger: "#E5584B",
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        display: ["Oswald", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
