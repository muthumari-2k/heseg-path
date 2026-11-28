/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        navy: { DEFAULT: '#12224F', deep: '#0B173B', soft: '#1B3270' },
        cream: '#FBF5E6',
        gold: { DEFAULT: '#F6B93B', deep: '#D99A12' },
        brick: '#B8463F',
        sky: '#2E6DB4',
      },
      fontFamily: {
        display: ['"Bricolage Grotesque"', 'system-ui', 'sans-serif'],
        body: ['"Nunito Sans"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
