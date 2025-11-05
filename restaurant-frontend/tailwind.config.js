/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        'sans': ['system-ui', '-apple-system', 'sans-serif'],
      },
      colors: {
        vintage: {
          navy: '#1f2530',
          cream: '#f5f0e6',
          mustard: '#d9a441',
          brown: '#8b7355',
        }
      }
    },
  },
  plugins: [],
}