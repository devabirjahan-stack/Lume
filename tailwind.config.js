/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
    "./data/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#111111",
        cream: "#F6F2EA",
        sand: "#E9E2D4",
        lime: "#D2F25C",
        sale: "#C7363C",
        line: "#E2DDD2",
        muted: "#6B675F",
      },
      fontFamily: {
        sans: ["var(--font-dm-sans)", "system-ui", "sans-serif"],
        serif: ["var(--font-instrument-serif)", "Georgia", "serif"],
      },
      maxWidth: {
        page: "1440px",
      },
    },
  },
  plugins: [],
};
