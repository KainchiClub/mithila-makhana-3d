/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        terracotta: "#B85032",
        terracottaDark: "#8F3A22",
        sage: "#6B8E6B",
        linen: "#F5F0E6",
        charcoal: "#262322",
        gold: "#C89B3C"
      }
    },
  },
  plugins: [],
};
