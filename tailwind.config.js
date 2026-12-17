/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        navy: '#355872',        // deep slate blue — dark sections, headings
        ink: '#1D3447',         // deepest slate — overlay / navbar base
        emerald: '#7AAACE',     // muted steel blue — primary buttons, links
        gold: '#9CD5FF',        // soft sky blue — eyebrows, icons, accents
        lilac: '#BFDDF5',       // soft sky tint
        blush: '#DCEEFF',       // very light sky tint
        offwhite: '#F7F8F0',    // warm ivory background
        charcoal: '#243B4E',    // body text
      },
      fontFamily: {
        heading: ['Fraunces', 'Georgia', 'serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
      },
      maxWidth: {
        container: '1200px',
      },
    },
  },
  plugins: [],
}