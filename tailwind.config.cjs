/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  safelist: [
    'bg-primary-orange/10',
    'bg-primary-orange/20',
    'bg-primary-orange/25',
    'bg-primary-blue/10',
    'bg-primary-blue/20',
    'hover:bg-primary-orange/10',
    'hover:bg-primary-orange/20',
    'hover:shadow-primary-orange/25',
    'text-primary-orange',
    'text-primary-blue',
    'bg-primary-orange',
    'bg-primary-blue',
    'border-primary-orange',
    'border-primary-blue',
    'from-primary-blue',
    'to-primary-blue',
    'from-primary-orange',
    'to-primary-orange',
    'ring-primary-orange',
    'ring-primary-blue',
    'focus:ring-primary-orange',
    'focus:border-primary-orange',
  ],
  theme: {
    extend: {
      colors: {
        "primary-blue": "#2a3b8f",
        "primary-orange": "#f7931e",
      },
    },
  },
  plugins: [],
};
