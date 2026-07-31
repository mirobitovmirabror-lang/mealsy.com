/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#f1f9ec',
          100: '#e1f2d4',
          200: '#c3e5ac',
          300: '#9fd47d',
          400: '#7ec257',
          500: '#5fa838', // primary green
          600: '#4c8a2c',
          700: '#3d6d24',
          800: '#33571f',
          900: '#2b481c',
        },
        ink: {
          900: '#1f2420',
          700: '#3a423c',
          500: '#6b756e',
          300: '#a8b0a9',
        },
      },
      fontFamily: {
        display: ['"Fraunces"', 'serif'],
        body: ['"Inter"', 'sans-serif'],
      },
      boxShadow: {
        card: '0 2px 10px rgba(31, 36, 32, 0.06)',
        pop: '0 8px 30px rgba(31, 36, 32, 0.12)',
      },
      borderRadius: {
        xl2: '1.25rem',
      },
    },
  },
  plugins: [],
}
