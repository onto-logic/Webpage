/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: '#F7F4EE',
        'warm-white': '#FDFCF9',
        ink: '#1A1814',
        'ink-soft': '#3D3A34',
        'ink-muted': '#7A7570',
        accent: '#8B6F4E',
        'accent-light': '#C4A882',
        'accent-pale': '#EDE3D8',
        teal: '#2E6B5E',
        'teal-light': '#4A9B8A',
        'teal-pale': '#D8EDE9',
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'serif'],
        sans: ['"DM Sans"', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
