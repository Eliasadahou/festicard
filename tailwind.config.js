/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        sapin: { 950: '#06140f', 900: '#0a2019', 800: '#0f3b2a', 700: '#165239' },
        bordeaux: { 900: '#2e0712', 800: '#4d0e20', 700: '#6e1630', 600: '#8a1c35' },
        nuit: { 950: '#04081a', 900: '#070d26', 800: '#0d1a45', 700: '#16296a' },
        or: { 300: '#f7e6b8', 400: '#eed39b', 500: '#e3c27d', 600: '#c9a45a' },
        neige: '#f7f4ee',
      },
      fontFamily: {
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"DM Sans"', 'system-ui', 'sans-serif'],
        script: ['"Great Vibes"', 'cursive'],
      },
      boxShadow: {
        glow: '0 0 60px -10px rgba(227,194,125,0.45)',
        card: '0 30px 80px -30px rgba(0,0,0,0.7)',
      },
    },
  },
  plugins: [],
};
