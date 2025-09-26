/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",   // ✅ must start with ./src, not .src
  ],
  theme: {
    extend: {},
  },
  plugins: [require("daisyui")],
};
