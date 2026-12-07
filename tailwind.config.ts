import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        alabaster: '#FAF8F5',
        linen: '#F3EFEA',
        champagne: '#E8E2DA',
        bronze: '#B08D79',
        'bronze-dark': '#7A5B4B',
        charcoal: '#1C1A19',
        graphite: '#524C48',
      },
      fontFamily: {
        sans: ['Assistant', 'Heebo', 'sans-serif'],
        editorial: ['"Frank Ruhl Libre"', 'serif'],
        wordmark: ['"Cormorant Garamond"', 'serif'],
      },
      boxShadow: {
        soft: '0 10px 30px -12px rgba(28, 26, 25, 0.08)',
        editorial: '0 20px 45px -20px rgba(28, 26, 25, 0.12)',
      },
    },
  },
  plugins: [],
};

export default config;
