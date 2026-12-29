// Tailwind settings for taxi-google-ads.html. Rebuild command is in README.md.
module.exports = {
  content: ['./taxi-google-ads.html', './js/leads.js'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        brand: {
          dark: '#0b0f19',
          darker: '#070a12',
          surface: '#111827',
          card: '#131c31',
          border: '#1f293d',
          borderLight: '#2e3d5b',
          blue: '#1a73e8',
          blueHover: '#1557b0',
          emerald: '#00c982',
          emeraldHover: '#00d084',
          taxi: '#f59e0b',
          taxiGold: '#fbbf24',
          slateMuted: '#94a3b8'
        }
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'Inter', 'sans-serif'],
      }
    }
  }
};
