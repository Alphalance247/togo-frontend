
/** @type {import('tailwindcss').Config} */

export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        poppins: ['Poppins', 'sans-serif'],
      },
    },
    screens: {

      // => @media (max-width: 380px) { ... }
      xs: { max: "380px" },
      
      ssm: { max: "360px" },

      xxsm: {max: "340px"},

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
