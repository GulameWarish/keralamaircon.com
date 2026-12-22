/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          navy: '#073B70',
          blue: '#0877B9',
          sky: '#12A6D6',
          green: '#43A047',
          light: '#F4F8FB',
          dark: '#172B45',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        heading: ['Plus Jakarta Sans', 'Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 4px 20px -2px rgba(7, 59, 112, 0.08)',
        'card-hover': '0 12px 30px -4px rgba(7, 59, 112, 0.14)',
      },
    },
  },
  plugins: [],
}
