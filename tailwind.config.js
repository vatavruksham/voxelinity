/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#22d3ee', // cyan
          light: '#67e8f9',
          dark: '#06b6d4',
        },
        accent: {
          DEFAULT: '#a3e635', // lime
          light: '#bef264',
          dark: '#84cc16',
        },
        surface: {
          DEFAULT: '#05080f',
          50: '#071018',
          100: '#0a1220',
          200: '#121a2a',
          300: '#1a2438',
        },
        ink: {
          DEFAULT: '#e8eef7',
          soft: '#9aa8bc',
          muted: '#6b7a90',
        },
      },
      fontFamily: {
        display: ['Syne', 'system-ui', 'sans-serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 1px 3px rgba(34,211,238,0.06), 0 8px 24px rgba(0,0,0,0.35)',
        'card-hover': '0 10px 34px rgba(34,211,238,0.18)',
        glow: '0 0 24px rgba(34,211,238,0.40)',
        'glow-lime': '0 0 24px rgba(163,230,53,0.35)',
      },
      animation: {
        'fade-up': 'fadeUp 0.6s ease-out forwards',
        'fade-in': 'fadeIn 0.6s ease-out forwards',
        'pulse-glow': 'pulseGlow 2.4s ease-in-out infinite',
        float: 'float 6s ease-in-out infinite',
        spin3d: 'spin3d 14s linear infinite',
        'spin3d-slow': 'spin3d 22s linear infinite',
        floatMesh: 'floatMesh 5s ease-in-out infinite',
        'generate-pulse': 'generatePulse 1.6s ease-in-out infinite',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: 0, transform: 'translateY(24px)' },
          '100%': { opacity: 1, transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: 0 },
          '100%': { opacity: 1 },
        },
        pulseGlow: {
          '0%, 100%': { boxShadow: '0 0 18px rgba(34,211,238,0.30)' },
          '50%': { boxShadow: '0 0 30px rgba(34,211,238,0.55)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        spin3d: {
          '0%': { transform: 'rotateX(-18deg) rotateY(0deg)' },
          '100%': { transform: 'rotateX(-18deg) rotateY(360deg)' },
        },
        floatMesh: {
          '0%, 100%': { transform: 'translateY(0) translateZ(0)' },
          '50%': { transform: 'translateY(-16px) translateZ(12px)' },
        },
        generatePulse: {
          '0%, 100%': { opacity: 0.45, transform: 'scale(1)' },
          '50%': { opacity: 1, transform: 'scale(1.08)' },
        },
      },
    },
  },
  plugins: [],
};
