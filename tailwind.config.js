/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ocean: {
          950: '#041018',
          900: '#071A26',
          800: '#0B2838',
          700: '#0F3C4E',
        },
        teal: {
          600: '#0F5C63',
          500: '#138A8A',
          400: '#2DD4BF',
        },
        forest: {
          900: '#0F2E24',
          800: '#1B4D3E',
          600: '#2E7D5B',
          400: '#5BB98C',
        },
        cream: {
          50: '#FAF7F0',
          100: '#F5F1E6',
          200: '#E8E0CE',
        },
        rust: {
          500: '#D97742',
          600: '#C45335',
        },
      },
      fontFamily: {
        display: ['"Bebas Neue"', '"Oswald"', 'sans-serif'],
        heading: ['"Barlow Condensed"', '"Oswald"', 'sans-serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        editorial: ['"Playfair Display"', 'Georgia', 'serif'],
      },
    },
  },
  plugins: [],
};
