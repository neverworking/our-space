/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html','./src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#ff6ea8',
        ink: '#16161a',
        cream: '#fff8fb'
      },
      fontFamily: {
        display: ['ui-sans-serif','system-ui','Inter','sans-serif'],
        body: ['ui-sans-serif','system-ui','Inter','sans-serif']
      }
    }
  },
  plugins: []
}
