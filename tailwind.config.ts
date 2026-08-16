import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}', './content/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // Deep navy — primary brand color, matches the wordmark in wasazologoc.png.
        // Used for headers, body text-on-light, and primary buttons.
        navy: {
          50: '#f0f4fa',
          100: '#dae3f2',
          200: '#b9cbe6',
          300: '#8ea9d3',
          400: '#5f81ba',
          500: '#3d5fa0',
          600: '#2c4784',
          700: '#24396a',
          800: '#1f2f56',
          900: '#1b2a4a',
          950: '#0f1830',
        },
        // Sky/aqua — secondary brand color, matches the water-drop icon and gradient in the logo.
        // Used for links, secondary buttons, and water/hygiene-themed accents.
        aqua: {
          50: '#eff9ff',
          100: '#dff2ff',
          200: '#b9e6ff',
          300: '#7cd4ff',
          400: '#38b6ff',
          500: '#0099f7',
          600: '#0077cc',
          700: '#005fa3',
          800: '#075186',
          900: '#0c4470',
          950: '#082b4a',
        },
        // Warm amber — reserved for urgent/high-intent CTAs (Call Now, Emergency, Get Quote)
        // to create contrast against the cool navy/aqua base, distinct from all-blue/green competitors.
        safety: {
          50: '#fffbeb',
          100: '#fef3c7',
          200: '#fde68a',
          300: '#fcd34d',
          400: '#fbbf24',
          500: '#f59e0b',
          600: '#d97706',
          700: '#b45309',
          800: '#92400e',
          900: '#78350f',
        },
      },
      fontFamily: {
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};

export default config;
