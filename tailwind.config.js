/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        cream:  '#FFF8F0',
        ember:  '#FF4D00',
        gold:   '#FFB800',
        forest: '#1A2E1A',
        clay:   '#C4673A',
        blush:  '#FFE8D6',
        ink:    '#0D0D0D',
      },
      fontFamily: {
        display: ['"Bebas Neue"', 'sans-serif'],
        body:    ['"DM Sans"', 'sans-serif'],
        mono:    ['"Space Mono"', 'monospace'],
      },
    },
  },
  plugins: [],
}
