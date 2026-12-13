/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: '#081d45', royal: '#0c52a7', scarlet: '#e3212d', sun: '#f58220', cream: '#fffaf3'
      },
      fontFamily: { sans: ['DM Sans', 'sans-serif'], display: ['Outfit', 'sans-serif'] },
      boxShadow: { soft: '0 12px 35px rgba(8,29,69,.08)', elevate: '0 20px 70px rgba(8,29,69,.16)' }
    }
  }, plugins: []
}
