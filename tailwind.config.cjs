/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary:   "#4A7C7E",
        secondary: "#7B9E87",
        accent:    "#C4956A",
        bg:        "#F5F2ED",
        card:      "#FFFFFF",
        textMain:  "#2D3748",
        textMuted: "#718096",
      },
      fontFamily: {
        sans:    ["'Lato'", "sans-serif"],
        heading: ["'Merriweather'", "serif"],
      },
    },
  },
  plugins: [],
}