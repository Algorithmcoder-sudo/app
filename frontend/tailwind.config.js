/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./public/index.html"
  ],
  theme: {
    extend: {
      colors: {
        'gold': {
          DEFAULT: '#C8A165',
          50: '#F7F3ED',
          100: '#EFE7DA',
          200: '#DFC9B5',
          300: '#D0AC8F',
          400: '#C8A165',
          500: '#B8955A',
          600: '#9D7E4B',
          700: '#7A623A',
          800: '#574529',
          900: '#342918',
        },
        'black': '#181818',
        'gray-light': '#F8F8F8',
      },
      fontFamily: {
        'sans': ['Inter', 'ui-sans-serif', 'system-ui'],
        'serif': ['ui-serif', 'Georgia'],
        'mono': ['ui-monospace', 'SFMono-Regular'],
      },
      animation: {
        'fadeInUp': 'fadeInUp 0.8s ease-out',
        'bounce-slow': 'bounce 2s infinite',
      },
      keyframes: {
        fadeInUp: {
          '0%': {
            opacity: '0',
            transform: 'translateY(30px)'
          },
          '100%': {
            opacity: '1',
            transform: 'translateY(0)'
          }
        }
      },
      backgroundImage: {
        'gold-gradient': 'linear-gradient(135deg, #C8A165 0%, #D4B375 100%)',
        'gold-gradient-hover': 'linear-gradient(135deg, #B8955A 0%, #C8A165 100%)',
      },
      boxShadow: {
        'gold': '0 10px 20px rgba(200, 161, 101, 0.3)',
        'gold-lg': '0 20px 40px rgba(200, 161, 101, 0.4)',
      }
    },
  },
  plugins: [],
};