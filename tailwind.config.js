/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        hand: ['Caveat', 'cursive'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      colors: {
        midnight: {
          950: '#05050f',
          900: '#0a0a1a',
          800: '#12122a',
          700: '#1a1a3a',
          600: '#262650',
        },
        violet: {
          glow: '#a78bfa',
          soft: '#c4b5fd',
          mist: '#ddd6fe',
        },
      },
      backgroundImage: {
        'gradient-hero':
          'radial-gradient(ellipse 80% 60% at 50% -10%, rgba(139, 92, 246, 0.22), transparent 60%), radial-gradient(ellipse 60% 50% at 85% 30%, rgba(167, 139, 250, 0.12), transparent 65%), radial-gradient(ellipse 70% 60% at 10% 80%, rgba(91, 33, 182, 0.14), transparent 60%)',
        'gradient-name': 'linear-gradient(120deg, #a78bfa 0%, #c4b5fd 45%, #e9d5ff 100%)',
      },
      animation: {
        'breathe': 'breathe 3.2s ease-in-out infinite',
        'float-slow': 'floatSlow 9s ease-in-out infinite',
        'pulse-glow': 'pulseGlow 4s ease-in-out infinite',
      },
      keyframes: {
        breathe: {
          '0%, 100%': { transform: 'scale(1)', boxShadow: '0 0 24px rgba(167, 139, 250, 0.45)' },
          '50%': { transform: 'scale(1.06)', boxShadow: '0 0 44px rgba(167, 139, 250, 0.75)' },
        },
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-14px)' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: '0.55' },
          '50%': { opacity: '1' },
        },
      },
    },
  },
  plugins: [],
};
