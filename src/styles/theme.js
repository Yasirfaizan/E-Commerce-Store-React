const theme = {
  colors: {
    primary: {
      from: '#06b6d4', // cyan-500
      to: '#7c3aed',   // violet-600
      light: '#67e8f9', // cyan-300
      dark: '#5b21b6',  // violet-800
    },
    accent: {
      from: '#ec4899', // pink-500
      to: '#f59e0b',   // amber-500
      light: '#fbcfe8', // pink-200
      dark: '#b45309',  // amber-700
    },
    surface: {
      light: '#ffffff',
      dark: '#111827', // gray-900
      muted: '#6b7280', // gray-500
    }
  },
  gradients: {
    primary: 'linear-gradient(90deg, var(--primary-from), var(--primary-to))',
    accent: 'linear-gradient(90deg, var(--accent-from), var(--accent-to))',
    glass: 'linear-gradient(135deg, rgba(255,255,255,0.1), rgba(255,255,255,0))',
  },
  shadows: {
    subtle: '0 2px 10px rgba(0,0,0,0.1)',
    medium: '0 4px 20px rgba(0,0,0,0.15)',
    strong: '0 8px 30px rgba(0,0,0,0.2)',
  },
  transitions: {
    fast: '150ms ease-in-out',
    normal: '300ms ease-in-out',
    slow: '500ms ease-in-out',
  }
};

export default theme;