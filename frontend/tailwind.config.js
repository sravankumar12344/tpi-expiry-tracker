/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#edf7ff",
          100: "#d6ecff",
          500: "#0070d1",
          700: "#00569f"
        }
      }
    }
  },
  plugins: []
};
