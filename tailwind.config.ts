import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}'
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          black: '#121212',
          beige: '#D9CCB2',
          stone: '#7F7A73',
          white: '#F8F7F4'
        }
      }
    }
  },
  plugins: []
};

export default config;
