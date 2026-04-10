import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{js,ts,jsx,tsx}', './components/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: '#061126',
        steel: '#8390a2',
        accent: '#d4af37',
        panel: '#0b1d3d'
      },
      boxShadow: {
        glow: '0 0 45px rgba(212, 175, 55, 0.22)',
        card: '0 22px 50px rgba(6, 17, 38, 0.35)'
      },
      backgroundImage: {
        radial: 'radial-gradient(var(--tw-gradient-stops))'
      }
    }
  },
  plugins: []
};

export default config;
