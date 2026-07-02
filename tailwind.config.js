/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // AfriWear brand palette — warm, earthy, heritage-rooted.
        terracotta: { light: '#E2711D', DEFAULT: '#C1440E', dark: '#9A3412' },
        gold: { light: '#F2C14E', DEFAULT: '#E8A33D', dark: '#C98A2B' },
        espresso: { light: '#5C3A21', DEFAULT: '#3B2417', dark: '#2A1A10' },
        sand: { light: '#FBF3E4', DEFAULT: '#F7EAD3', dark: '#EFDCBB' },
        olive: '#5C6B47',
      },
      fontFamily: {
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['Poppins', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
