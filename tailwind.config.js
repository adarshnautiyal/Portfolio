import forms from '@tailwindcss/forms';

export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        surface: '#0b1220',
        panel: 'rgba(255,255,255,0.08)',
        accent: '#7c3aed',
        accent2: '#14b8a6'
      },
      boxShadow: {
        glow: '0 25px 70px rgba(124, 58, 237, 0.18)',
        glass: '0 25px 50px rgba(0, 0, 0, 0.35)'
      },
      backgroundImage: {
        'hero-gradient': 'radial-gradient(circle at top, rgba(124,58,237,.18), transparent 30%), radial-gradient(circle at bottom right, rgba(20,184,166,.12), transparent 25%)'
      }
    }
  },
  plugins: [forms]
};
