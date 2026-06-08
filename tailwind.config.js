/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        /* Paleta extraída del logo oficial Alerta Violeta */
        marca: {
          oscuro: '#4C2882',
          violeta: '#7B2D8E',
          magenta: '#D946EF',
          lavanda: '#A78BFA',
          suave: '#E9D5FF',
          crema: '#FAF7FF',
        },
        violeta: {
          50: '#FAF7FF',
          100: '#F3EBFF',
          200: '#E9D5FF',
          300: '#D8B4FE',
          400: '#C084FC',
          500: '#A855F7',
          600: '#9333EA',
          700: '#7B2D8E',
          800: '#5B2578',
          900: '#4C2882',
          950: '#2E1548',
        },
      },
      fontFamily: {
        sans: ['DM Sans', 'system-ui', 'sans-serif'],
        display: ['DM Sans', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        suave: '0 4px 24px rgba(76, 40, 130, 0.12)',
        card: '0 8px 32px rgba(76, 40, 130, 0.14)',
        cardHover: '0 16px 48px rgba(76, 40, 130, 0.2)',
        glow: '0 0 60px rgba(217, 70, 239, 0.25)',
        nav: '0 4px 20px rgba(46, 21, 72, 0.15)',
      },
      backgroundImage: {
        'gradient-marca': 'linear-gradient(135deg, #4C2882 0%, #9333EA 45%, #D946EF 100%)',
        'gradient-suave': 'linear-gradient(180deg, #FAF7FF 0%, #F3EBFF 50%, #FFFFFF 100%)',
        'mesh-hero': 'radial-gradient(ellipse 80% 60% at 20% 20%, rgba(217,70,239,0.15), transparent), radial-gradient(ellipse 60% 50% at 80% 80%, rgba(76,40,130,0.12), transparent)',
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-out',
        'slide-up': 'slideUp 0.5s ease-out',
        float: 'float 5s ease-in-out infinite',
        'pulse-soft': 'pulseSoft 3s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        pulseSoft: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.7' },
        },
      },
    },
  },
  plugins: [],
};
