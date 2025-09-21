/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      keyframes: {
        // expand gradient from left to right
        "home-bg-text": {
          "0%": { backgroundSize: "0% 100%", backgroundPosition: "left center" },
          "100%": { backgroundSize: "100% 100%", backgroundPosition: "left center" }
        },
        // move cursor left -> right (percentage of parent width)
        "home-cursor": {
          "0%": { left: "0%" },
          "100%": { left: "100%" }
        },
        // blink the cursor
        "blink-cursor": {
          "0%, 49%": { opacity: "1" },
          "50%, 100%": { opacity: "0" }
        }
      },
      animation: {
        "home-bg-text": "home-bg-text 4s linear forwards",
        "home-cursor": "home-cursor 4s linear forwards",
        "blink-cursor": "blink-cursor 1s step-start infinite"
      }
    }
  },
  plugins: []
};
