/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#0a0a0a',
        paper: '#f0eee8',
        gold: '#c6a04a',
        'gold-light': '#e1c675',
      },
      boxShadow: {
        brutal: '7px 7px 0 #0a0a0a',
        'brutal-gold': '7px 7px 0 #c6a04a',
      },
    },
  },
  plugins: [],
}
