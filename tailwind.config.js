/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        gym: {
          bg: "#070707",
          dark: "#111111",
          card: "#181818",
          cardHover: "#202020",
          border: "rgba(212, 175, 55, 0.15)",
          borderBright: "rgba(244, 197, 66, 0.4)",
          gold: "#D4AF37",
          goldBright: "#F4C542",
          amber: "#FFB000",
          muted: "#B8B8B8",
          subtle: "#7E7E7E"
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Cinzel', 'Playfair Display', 'serif'],
        heading: ['Montserrat', 'Inter', 'sans-serif'],
      },
      backgroundImage: {
        'gold-gradient': 'linear-gradient(135deg, #F4C542 0%, #D4AF37 50%, #B8860B 100%)',
        'gold-metallic': 'linear-gradient(90deg, #F5D77F 0%, #D4AF37 40%, #AA771C 70%, #F5D77F 100%)',
        'dark-gradient': 'linear-gradient(180deg, rgba(7,7,7,0.8) 0%, rgba(17,17,17,0.95) 100%)',
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'shimmer': 'shimmer 2.5s linear infinite',
      },
      keyframes: {
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        }
      }
    },
  },
  plugins: [],
}
