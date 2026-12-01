/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx}", "./components/**/*.{js,jsx}", "./features/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        brand: { DEFAULT: "#2563EB", dark: "#1D4ED8", soft: "#EFF6FF" },
        ink: "#111827",
        muted: "#64748B",
        line: "#E2E8F0",
        canvas: "#F8FAFC"
      },
      boxShadow: {
        soft: "0 8px 30px rgba(15, 23, 42, 0.06)"
      }
    }
  },
  plugins: []
};
