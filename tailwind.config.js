/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'astro-green': '#1a4731',
        'astro-green-light': '#2d6a4f',
        'astro-green-btn': '#1e5c3a',
        'astro-yellow': '#f5c400',
        'astro-yellow-dark': '#e6b800',
      },
      fontFamily: {
        sans: ['Montserrat', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
