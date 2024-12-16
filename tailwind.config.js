
/** @type {import('tailwindcss').Config} */

export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        poppins: ['Poppins', 'sans-serif'],
      },
      colors: {
        gold: {
          100: 'hsla(53, 75%, 24%, 0.2)',
          200: 'hsla(52, 83%, 93%, 1)',
          300: 'hsla(53, 82%, 85%, 1)',
          800: 'hsla(53, 75%, 31%, 1)',
          900: 'hsla(53, 75%, 24%, 1)',
        },
        secondary: 'rgba(234, 210, 33, 1)'
      },
      animation: {
        'spin-slow': 'spin 8s linear infinite',
      },
    },
    screens: {

      // => @media (max-width: 380px) { ... }
      xs: { max: "380px" },

      ssm: { max: "360px" },

      xxsm: { max: "340px" },

      ss: "390px",
      // => @media (min-width: 390px) { ... }
      ns: "420px",
      // => @media (min-width: 420px) { ... }
      sm: "460px",
      // => @media (min-width: 460px) { ... }

      md: "960px",
      // => @media (min-width: 960px) { ... }

      lg: "1440px",

      // => @media (min-width: 1440px) { ... }
    },
  },
};
