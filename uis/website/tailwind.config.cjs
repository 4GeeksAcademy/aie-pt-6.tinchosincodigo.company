module.exports = {
  content: {
    relative: true,
    files: ['./index.html', './application.html', './validation.js']
  },
  theme: {
    extend: {
      colors: {
        stone: { 50: '#faf7f2', 100: '#f0ebe4', 500: '#686058', 950: '#1c1b18' }
      },
      fontFamily: { sans: ['Verdana', 'Geneva', 'sans-serif'] }
    }
  }
};