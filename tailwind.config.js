/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        forest: { DEFAULT: '#245C3A', dark: '#1B4A2E' },
        fresh: { DEFAULT: '#72A65A', dark: '#4F7F3A' },
        cream: '#F8F9F4',
        sage: { DEFAULT: '#DCE8D5', light: '#ECF2E8' },
        ink: '#26332A',
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans Variable"', 'system-ui', 'sans-serif'],
        display: ['"Fraunces Variable"', 'Georgia', 'serif'],
      },
      boxShadow: { soft: '0 8px 30px -12px rgba(36,92,58,.25)' },
    },
  },
  plugins: [],
}
