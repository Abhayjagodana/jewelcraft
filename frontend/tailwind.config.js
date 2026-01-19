/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
      "./index.html",
      "./src/**/*.{js,ts,jsx,tsx}"  // include all your source files
    ],
    theme: {
      extend: {
        colors: {
          primary: "#FF7F50",   // example orange
          secondary: "#4B5563", // gray
          accent: "#3B82F6",    // blue
          foreground: "#111827",
          muted: "#F3F4F6",
        },
        boxShadow: {
          "warm-lg": "0 10px 15px -3px rgba(255, 127, 80, 0.3), 0 4px 6px -2px rgba(255, 127, 80, 0.05)",
        },
      },
    },
    plugins: [],
  };
  