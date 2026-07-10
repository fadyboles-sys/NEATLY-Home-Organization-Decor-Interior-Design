/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        sage: {
          50: '#f4f6f1',
          100: '#e6ebe0',
          200: '#cdd7c2',
          300: '#adbf9e',
          400: '#8f9779',
          500: '#7a8265',
          600: '#626951',
          700: '#4e5341',
          800: '#3e4233',
          900: '#333628',
        },
        gold: {
          50: '#fdf9ec',
          100: '#faf0cc',
          200: '#f4df94',
          300: '#edc955',
          400: '#d4af37',
          500: '#b8941e',
          600: '#9a7516',
          700: '#7a5a14',
          800: '#644916',
          900: '#553d17',
        },
        charcoal: {
          50: '#f6f6f6',
          100: '#e7e7e7',
          200: '#d1d1d1',
          300: '#b0b0b0',
          400: '#888888',
          500: '#6d6d6d',
          600: '#5d5d5d',
          700: '#4f4f4f',
          800: '#3d3d3d',
          900: '#2a2a2a',
        },
      },
      fontFamily: {
        sans: ['Inter', 'Tajawal', 'system-ui', 'sans-serif'],
        display: ['Playfair Display', 'Tajawal', 'Georgia', 'serif'],
        arabic: ['Tajawal', 'Arial', 'sans-serif'],
      },
      animation: {
        'slide-in': 'slideIn 0.35s cubic-bezier(0.4, 0, 0.2, 1)',
        'slide-in-rtl': 'slideInRTL 0.35s cubic-bezier(0.4, 0, 0.2, 1)',
        'fade-in': 'fadeIn 0.4s ease-out',
        'fade-up': 'fadeUp 0.5s ease-out',
      },
      keyframes: {
        slideIn: {
          from: { transform: 'translateX(100%)' },
          to: { transform: 'translateX(0)' },
        },
        slideInRTL: {
          from: { transform: 'translateX(-100%)' },
          to: { transform: 'translateX(0)' },
        },
        fadeIn: {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
        fadeUp: {
          from: { opacity: '0', transform: 'translateY(20px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
};
