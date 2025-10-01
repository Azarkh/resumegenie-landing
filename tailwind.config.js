/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
    "./pages/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          turquoise: "#00CBA9",
          cyan: "#00E5C3",
          navy: "#0A1F44",
          purple: "#8B5CF6",
        }
      },
      boxShadow: {
        glow: "0 8px 30px rgba(0,203,169,0.4)",
        cta: "0 12px 40px rgba(0,203,169,0.6)",
      },
      backgroundImage: {
        'gradient-soft': 'linear-gradient(to bottom right, rgb(239 246 255), rgb(236 254 255), white)'
      }
    },
  },
  plugins: [],
};

