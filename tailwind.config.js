/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      colors: {
        yara: {
          blue: '#0192D3',
          red: '#CC3E2F',
          ink: '#111315',
          muted: '#6B7280',
          hairline: '#EAECEF',
          surface: '#F8F9FA',
        },
      },
    },
  },
  plugins: [],
};
