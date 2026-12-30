/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    './src/**/*.{html,ts}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'SF Pro Display', 'Segoe UI', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
      colors: {
        obsidian: {
          950: '#08090A',
          900: '#0D0E11',
          850: '#111216',
          800: '#16181D',
          700: '#1F2229',
        },
        alabaster: {
          50: '#FBFBFD',
          100: '#F5F5F7',
          200: '#E8E8ED',
        },
        accent: {
          DEFAULT: '#5E6AD2',
          light: '#7C86FF',
          dark: '#4F46E5',
        },
      },
      letterSpacing: {
        tightest: '-0.04em',
        tighter: '-0.03em',
      },
      boxShadow: {
        'subtle-light': '0 1px 2px rgba(0,0,0,0.04), 0 4px 16px rgba(0,0,0,0.03)',
        'subtle-dark': '0 1px 0 rgba(255,255,255,0.06) inset, 0 8px 30px rgba(0,0,0,0.45)',
        'glow-accent': '0 0 40px -10px rgba(94, 106, 210, 0.35)',
      },
    },
  },
  plugins: [],
};
