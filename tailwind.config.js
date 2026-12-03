/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      colors: {
        'brand-navy': '#141413',
        'brand-teal': '#D84523',
        'brand-amber': '#D84523',
        'brand-surface': '#F5F3EE',
        'brand-border': '#E6E3DA',
        'brand-muted': '#78756E',
        'brand-peach': '#FDF1EE',
        'brand-peach-border': '#F3CFC5',
      },
    },
  },
  plugins: [],
};
