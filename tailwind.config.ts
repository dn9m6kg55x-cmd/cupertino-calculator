import type { Config } from 'tailwindcss';

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: '#0a0b10',
        panel: '#11131a',
        key: '#242730',
        keyAlt: '#2f3340',
        accent: '#ff9f0a',
        text: '#f5f7fa',
        subtext: '#9ba4b5'
      },
      boxShadow: {
        glow: '0 16px 35px rgba(0, 0, 0, 0.45)',
        key: 'inset 0 1px 0 rgba(255,255,255,0.12), 0 8px 16px rgba(0,0,0,0.24)'
      },
      fontFamily: {
        sans: ['system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif']
      }
    }
  },
  plugins: []
} satisfies Config;
