/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './*.{ts,tsx}', './components/**/*.{ts,tsx}', './utils/**/*.{ts,tsx}', './services/**/*.{ts,tsx}', './data/**/*.{ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // 2026 identity — semantic tokens
        canvas: '#F7F7F5',
        surface: '#FFFFFF',
        ink: '#111110',
        graphite: '#5B5B56',
        cobalt: { DEFAULT: '#1E40FF', hover: '#1733D6', tint: '#EEF1FF' },
        vermilion: { DEFAULT: '#E03C1F', tint: '#FDEDEA' },
        hairline: '#E3E3DE',
        paper: '#F7F7F5',
        // Legacy palette names from the earlier dark theme, remapped to the new
        // light tokens so existing components follow the new identity.
        midnight: {
          950: '#FFFFFF', 900: '#FFFFFF', 850: '#FFFFFF', 800: '#F7F7F5', 700: '#EDEDE9', 600: '#E3E3DE',
        },
        ivory: { 50: '#111110', 100: '#111110', 200: '#5B5B56', 300: '#5B5B56' },
        gold: {
          50: '#EEF1FF', 100: '#DDE3FF', 200: '#BBC7FF', 300: '#1E40FF', 400: '#1E40FF',
          500: '#1E40FF', 600: '#1E40FF', 700: '#1733D6', 800: '#1229B0', 900: '#0E1F86', 950: '#0A1660',
        },
        brand: {
          50: '#EEF1FF', 100: '#DDE3FF', 200: '#BBC7FF', 300: '#1E40FF', 400: '#1E40FF',
          500: '#1E40FF', 600: '#1E40FF', 700: '#1733D6', 800: '#1229B0', 900: '#0E1F86', 950: '#0A1660',
        },
        indigo: {
          50: '#EEF1FF', 100: '#DDE3FF', 200: '#BBC7FF', 300: '#1E40FF', 400: '#1E40FF',
          500: '#1E40FF', 600: '#1E40FF', 700: '#1733D6', 800: '#1229B0', 900: '#0E1F86', 950: '#0A1660',
        },
        violet: {
          50: '#EEF1FF', 100: '#DDE3FF', 200: '#BBC7FF', 300: '#1E40FF', 400: '#1E40FF',
          500: '#1E40FF', 600: '#1E40FF', 700: '#1733D6', 800: '#1229B0', 900: '#0E1F86', 950: '#0A1660',
        },
        purple: {
          50: '#EEF1FF', 100: '#DDE3FF', 200: '#BBC7FF', 300: '#1E40FF', 400: '#1E40FF',
          500: '#1E40FF', 600: '#1E40FF', 700: '#1733D6', 800: '#1229B0', 900: '#0E1F86', 950: '#0A1660',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', '"Segoe UI"', 'Roboto', 'sans-serif'],
        display: ['"Space Grotesk"', 'Inter', 'system-ui', 'sans-serif'],
        serif: ['"Space Grotesk"', 'Inter', 'system-ui', 'sans-serif'],
        editorial: ['Inter', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        lg: '4px', xl: '6px', '2xl': '8px', '3xl': '10px',
      },
      boxShadow: {
        soft: '0 1px 0 #E3E3DE',
        gold: 'none',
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
