import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Dark theme
        dark: {
          bg: '#080B14',
          secondary: '#0F172A',
          card: '#111827',
          border: '#1E293B',
        },
        // Light theme
        light: {
          bg: '#F8FAFC',
          secondary: '#F1F5F9',
          card: '#FFFFFF',
          border: '#E2E8F0',
        },
        // Accent
        accent: {
          primary: '#38BDF8',
          secondary: '#8B5CF6',
          glow: 'rgba(56, 189, 248, 0.15)',
        },
      },
      fontFamily: {
        heading: ['Space Grotesk', 'system-ui', 'sans-serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-hero': 'linear-gradient(135deg, #080B14 0%, #0F172A 50%, #080B14 100%)',
        'gradient-accent': 'linear-gradient(135deg, #38BDF8, #8B5CF6)',
        'gradient-card': 'linear-gradient(135deg, rgba(56,189,248,0.1), rgba(139,92,246,0.05))',
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-out forwards',
        'slide-up': 'slideUp 0.6s ease-out forwards',
        'float': 'float 6s ease-in-out infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
        'spin-slow': 'spin 8s linear infinite',
        'pulse-slow': 'pulse 4s ease-in-out infinite',
        'typing': 'typing 3.5s steps(40, end), blink .75s step-end infinite',
        'gradient-shift': 'gradientShift 8s ease infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        glow: {
          '0%': { boxShadow: '0 0 20px rgba(56,189,248,0.3)' },
          '100%': { boxShadow: '0 0 40px rgba(56,189,248,0.6)' },
        },
        typing: {
          '0%': { width: '0' },
          '100%': { width: '100%' },
        },
        blink: {
          '0%, 100%': { borderColor: 'transparent' },
          '50%': { borderColor: '#38BDF8' },
        },
        gradientShift: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
      },
      boxShadow: {
        'glow-sm': '0 0 15px rgba(56,189,248,0.2)',
        'glow-md': '0 0 30px rgba(56,189,248,0.3)',
        'glow-lg': '0 0 50px rgba(56,189,248,0.4)',
        'glow-purple': '0 0 30px rgba(139,92,246,0.3)',
        'card': '0 4px 24px rgba(0,0,0,0.3)',
        'card-hover': '0 8px 40px rgba(56,189,248,0.2)',
      },
      backdropBlur: {
        xs: '2px',
      },
    },
  },
  plugins: [],
};

export default config;
