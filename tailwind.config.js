/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        forest: {
          950: '#040b06',
          900: '#07140c',
          850: '#0a1d11',
          800: '#0e2818',
          700: '#153b23',
          600: '#1d5230',
        },
        limeleaf: {
          300: '#d9f99d',
          400: '#c4f83e',
          500: '#a3e635',
          600: '#84cc16',
        },
        charcoal: {
          50: '#f4f9f5',
          100: '#e2efe5',
          200: '#c5dccb',
          300: '#9fc1a9',
          400: '#749e82',
          500: '#4e785d',
          600: '#355843',
          700: '#213c2c',
          800: '#12261a',
          900: '#08140d',
          950: '#040b06',
        },
        engineering: {
          50: '#ecfdf5',
          100: '#d1fae5',
          200: '#a7f3d0',
          300: '#6ee7b7',
          400: '#34d399',
          500: '#10b981',
          600: '#059669',
          700: '#047857',
          800: '#065f46',
          900: '#064e3b',
        },
      },
      fontFamily: {
        display: ['Outfit', 'Inter', 'sans-serif'],
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
        script: ['Caveat', 'cursive'],
        mono: ['JetBrains Mono', 'Fira Code', 'SFMono-Regular', 'Menlo', 'Monaco', 'Consolas', 'monospace'],
      },
      boxShadow: {
        'lime-glow': '0 0 28px -4px rgba(196, 248, 62, 0.45)',
        'forest-card': '0 20px 50px -15px rgba(0, 0, 0, 0.75)',
      },
    },
  },
  plugins: [],
}
