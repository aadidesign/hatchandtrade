import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // Hatch & Trade brand — rocket orange + forest ink on warm cream
        cream: '#FBF7F1',
        sand: '#F2EADF',
        ink: '#15110D',
        forest: '#2C3A2E',
        orange: {
          DEFAULT: '#FF5A1F',
          50: '#FFF1EA',
          100: '#FFE0D1',
          400: '#FF7A47',
          500: '#FF5A1F',
          600: '#E84A12',
        },
        moss: '#6E7F5B',
        clay: '#E7C9B3',
        // soft card tints
        'card-cream': '#F6EFE4',
        'card-clay': '#F0E2D6',
        'card-moss': '#E3E8DB',
        'card-sky': '#DCE4EA',
        'card-blush': '#F3E5DD',
      },
      fontFamily: {
        display: ['var(--font-fraunces)', 'serif'],
        sans: ['var(--font-jakarta)', 'sans-serif'],
        mono: ['var(--font-mono)', 'monospace'],
      },
      borderRadius: {
        xl: '20px',
        '2xl': '28px',
        '3xl': '36px',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-100%)' },
        },
        'marquee-reverse': {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(0%)' },
        },
        float: {
          '0%,100%': { transform: 'translate(0,0)' },
          '50%': { transform: 'translate(20px,-16px)' },
        },
      },
      animation: {
        marquee: 'marquee 38s linear infinite',
        'marquee-reverse': 'marquee-reverse 38s linear infinite',
        'marquee-slow': 'marquee 60s linear infinite',
        float: 'float 9s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};

export default config;
