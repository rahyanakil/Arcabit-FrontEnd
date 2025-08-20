/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        customblack: "#141414", // custom black
      },
       container: {
      center: true,
      padding: '6rem', // space inside container
    },
    },
  },
  plugins: [],
}

