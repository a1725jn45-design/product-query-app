/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#0a7ea4',
        surface: '#f5f5f5',
        muted: '#687076',
        border: '#E5E7EB',
      }
    },
  },
  plugins: [],
}
