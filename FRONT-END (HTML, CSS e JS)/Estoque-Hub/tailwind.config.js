/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'sidebar-bg': '#0D111B', // Cor do seu sidebar original
        'primary-blue': '#3174f1',
      } 
    },
  },
  plugins: [],
};
