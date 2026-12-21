/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './*.{ts,tsx}', './components/**/*.{ts,tsx}', './utils/**/*.{ts,tsx}', './services/**/*.{ts,tsx}', './data/**/*.{ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        paper: '#F6F1E7',
        ink: '#0A111F',
        midnight: {
          950: '#060B14',
          900: '#0A111F',
          850: '#0E1729',
          800: '#131F36',
          700: '#1D2D4B',
          600: '#2A3F66',
        },
        ivory: {
          50: '#FDFBF7',
          100: '#F6F1E7',
          200: '#EAE0CE',
          300: '#D8C9AE',
        },
        gold: {
          300: '#E5CA8E',
          400: '#D8B66E',
          500: '#C9A45C',
          600: '#AD8841',
          700: '#8A6A2E',
        },
        brand: {
          50: '#fbf6ea',
          100: '#f5e9cb',
          200: '#ebd297',
          300: '#dfba63',
          400: '#d8b66e',
          500: '#c9a45c',
          600: '#ad8841',
          700: '#8a6a2e',
          800: '#6e5325',
          900: '#594321',
        }
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        serif: ['"Cormorant Garamond"', 'Merriweather', 'Georgia', 'serif'],
        editorial: ['Merriweather', 'Georgia', 'serif'],
      },
      boxShadow: {
        'soft': '0 12px 38px rgba(4, 9, 20, 0.35)',
        'gold': '0 0 28px rgba(201, 164, 92, 0.22)',
      },
      animation: {
        'fadeIn': 'fadeIn 0.45s ease-out',
        'slideUp': 'slideUp 0.5s cubic-bezier(0.16, 1, 0.3, 1)',
        'popIn': 'popIn 0.35s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards',
        'slideInLeft': 'slideInLeft 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(16px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        slideInLeft: {
          '0%': { transform: 'translateX(100%)', opacity: '0' },
          '100%': { transform: 'translateX(0)', opacity: '1' },
        },
        popIn: {
          '0%': { transform: 'scale(0.92) translateY(8px)', opacity: '0' },
          '100%': { transform: 'scale(1) translateY(0)', opacity: '1' },
        },
      }
    }
  },
  plugins: [],
};
