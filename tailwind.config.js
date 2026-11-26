/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        ar: ["Layaan", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
