module.exports = {
  content: ['./src/**/*.{ts,tsx,js,jsx,mdx}'],
  theme: {
    extend: {
      colors: {
        brand: { 50: '#f5fbfb', 100: '#e6f8f7', 300:'#6ee7e6', 500: '#06b6b4', 700:'#08908f' },
        accent: { 500: '#ff7a59' }
      },
      fontFamily: { sans: ['Inter', 'ui-sans-serif', 'system-ui'] },
      borderRadius: { xl: '14px' }
    }
  },
  plugins: []
}
