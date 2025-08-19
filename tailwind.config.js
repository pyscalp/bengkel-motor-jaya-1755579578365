/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#007bff', // Blue
        secondary: '#6610f2', // Indigo
        accent: '#6f42c1' // Purple
      }
    },
  },
  plugins: [],
}