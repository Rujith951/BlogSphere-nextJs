// tailwind.config.js
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#0070f3",
        secondary: "#1c1c1e",
        accent: "#e2e8f0",
        background: "#f9fafb",
        text: "#111827",
      },
    },
  },
  plugins: [],
};
