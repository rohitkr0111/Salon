/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        blush: {
          50: '#FDF7F8',
          100: '#F8E5E9',
          200: '#F3D0D8',
          300: '#EAB2C0',
          400: '#E0859E',
          500: '#D95D82', // Rose Pink
          600: '#C4466B',
          700: '#A43253',
          800: '#892B45',
          900: '#73273D',
        },
        ivory: '#FFFDFC',
        beige: '#F3EDE7',
        dark: '#171515',
        gold: {
          DEFAULT: '#C5A46D',
          light: '#E2CBA3',
          dark: '#A8854D'
        }
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Cormorant Garamond', 'Georgia', 'serif'],
        sans: ['Manrope', 'Inter', 'system-ui', 'sans-serif'],
        script: ['"Great Vibes"', 'cursive'],
      },
      boxShadow: {
        'soft': '0 4px 20px -2px rgba(217, 93, 130, 0.08), 0 2px 6px -1px rgba(0, 0, 0, 0.04)',
        'card': '0 10px 30px -4px rgba(23, 21, 21, 0.05)',
        'premium': '0 20px 40px -8px rgba(217, 93, 130, 0.12)',
      }
    },
  },
  plugins: [],
}
