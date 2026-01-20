// tailwind.config.js
module.exports = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx}",
    "./pages/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        'teal-dark': '#1a5653',
        'teal-deep': '#164e4b',
      },
    },
  },
  plugins: [
      require('@tailwindcss/aspect-ratio'),
  ],
};
