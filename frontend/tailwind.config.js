/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        midnight: "#101A2B",
        slate: {
          850: "#172A3A",
          900: "#132332",
          750: "#1E354A",
          700: "#223B52"
        },
        cyber: {
          teal: "#20C997",
          blue: "#38BDF8",
          amber: "#F5B942",
          coral: "#F06464",
          cloud: "#F4F7FA"
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'hud': '0 10px 25px -5px rgba(0, 0, 0, 0.5), 0 0 15px 0 rgba(32, 201, 151, 0.1)',
        'cyber-card': '0 10px 30px -10px rgba(0,0,0,0.7), 0 0 1px 1px rgba(56, 189, 248, 0.2)',
        'cyber-glow': '0 0 20px 2px rgba(56, 189, 248, 0.25)',
        'teal-glow': '0 0 20px 2px rgba(32, 201, 151, 0.3)'
      }
    },
  },
  plugins: [],
}
