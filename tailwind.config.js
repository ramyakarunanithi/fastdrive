/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      screens: {
        'xs': '420px',
      },
      colors: {
        fd: {
          bg: "#000000",
          surface: "#080D0B",
          card: "#0C1411",
          cardHover: "#111D18",
          border: "#1C2B24",
          borderLight: "#24342D",
          green: "#00A872",
          greenBright: "#10B981",
          greenGlow: "#34D399",
          muted: "#9CA3AF",
          subtle: "#6B7280",
        }
      },
      spacing: {
        '4.5': '1.125rem',
        '5.5': '1.375rem',
        '13': '3.25rem',
        '15': '3.75rem',
        '18': '4.5rem',
        '22': '5.5rem',
      },
      fontFamily: {
        display: ['Archivo', 'Inter', 'system-ui', 'sans-serif'],
        sans: ['DM Sans', 'Inter', 'system-ui', 'sans-serif'],
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        streak: {
          '0%': { transform: 'translateX(-100%)', opacity: '0' },
          '30%': { opacity: '0.6' },
          '100%': { transform: 'translateX(200%)', opacity: '0' },
        },
      },
      animation: {
        marquee: 'marquee 26s linear infinite',
        streak: 'streak 3.5s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
