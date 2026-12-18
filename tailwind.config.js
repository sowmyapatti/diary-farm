/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        forest: {
          50: '#FAF7EF',
          100: '#DCE9D8',
          200: '#C4D8C1',
          300: '#A8C6A7',
          400: '#82AA83',
          500: '#659765',
          600: '#4E8B57',
          700: '#4E8B57',
          800: '#153D2B',
          900: '#123324',
          950: '#0D261B',
        },
        fresh: {
          50: '#F1F7EF',
          100: '#DCE9D8',
          200: '#C4D8C1',
          300: '#A8C6A7',
          400: '#82AA83',
          500: '#659765',
          600: '#4E8B57',
          700: '#3E7047',
          800: '#2D5738',
          900: '#1D412C',
        },
        cream: {
          50: '#FAF7EF',
          100: '#FFFDF7',
          200: '#F0EBDD',
          300: '#E4DCCB',
          400: '#D2C6AE',
          500: '#B9A98A',
        },
        gold: {
          50: '#FBF7EC',
          100: '#F5EACB',
          200: '#EFDBA8',
          300: '#E7BD68',
          400: '#D9A94F',
          500: '#BE8D36',
          600: '#9B6F28',
        },
        charcoal: {
          50: '#F6F6F3',
          100: '#E9EBE6',
          200: '#D5D9D2',
          300: '#B8BEB7',
          400: '#909890',
          500: '#6D756E',
          600: '#535C55',
          700: '#3E4740',
          800: '#303832',
          900: '#252B26',
          950: '#171C18',
        }
      },
      fontFamily: {
        sans: ['Manrope', 'DM Sans', 'Inter', 'system-ui', 'sans-serif'],
        serif: ['DM Serif Display', 'Georgia', 'serif'],
      },
      boxShadow: {
        'soft': '0 2px 15px -3px rgba(0, 0, 0, 0.05), 0 4px 6px -2px rgba(0, 0, 0, 0.025)',
        'card': '0 4px 20px -2px rgba(27, 67, 50, 0.08)',
        'elevated': '0 20px 25px -5px rgba(27, 67, 50, 0.1), 0 10px 10px -5px rgba(27, 67, 50, 0.04)',
      }
    },
  },
  plugins: [],
}

