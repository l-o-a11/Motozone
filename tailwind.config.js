/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        electric: '#2F2FE4',
        deep: '#162E93',
        navy: '#1A1953',
        void: '#080616',
      },
      fontFamily: {
        display: ['Rajdhani', 'Space Grotesk', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        neon: '0 0 24px rgba(47, 47, 228, 0.45)',
        'neon-strong': '0 0 38px rgba(47, 47, 228, 0.72)',
        'card-blue': '0 14px 40px -12px rgba(22, 46, 147, 0.45)',
      },
      backgroundImage: {
        'fluid-radial':
          'radial-gradient(circle at 20% 20%, rgba(47, 47, 228, 0.24), transparent 52%), radial-gradient(circle at 80% 75%, rgba(22, 46, 147, 0.25), transparent 55%)',
        'moto-gradient': 'linear-gradient(135deg, #2F2FE4 0%, #162E93 52%, #1A1953 100%)',
      },
      keyframes: {
        slipstream: {
          '0%': { transform: 'translateX(-12%) translateY(0px)', opacity: '0.2' },
          '50%': { opacity: '0.8' },
          '100%': { transform: 'translateX(12%) translateY(-4px)', opacity: '0.2' },
        },
        pulseRing: {
          '0%': { transform: 'scale(0.92)', opacity: '0.85' },
          '70%': { transform: 'scale(1.45)', opacity: '0' },
          '100%': { transform: 'scale(1.45)', opacity: '0' },
        },
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
      },
      animation: {
        slipstream: 'slipstream 6s ease-in-out infinite alternate',
        'pulse-ring': 'pulseRing 2s cubic-bezier(0.22, 1, 0.36, 1) infinite',
        'float-slow': 'floatSlow 5s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
