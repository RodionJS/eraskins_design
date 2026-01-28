module.exports = {
  content: ["./*.html"],
  safelist: [
    "opacity-100",
    "visible",
    "translate-y-0",
    "pointer-events-none",
    "translate-x-full",
  ],
  theme: {
    extend: {
      keyframes: {
        fadeInUp: {
          "0%": {
            opacity: "0",
            transform: "translateY(20px)",
          },
          "100%": {
            opacity: "1",
            transform: "translateY(0)",
          },
        },
        typewriter: {
          from: { width: "0" },
          to: { width: "100%" },
        },
        blink: {
          "0%, 100%": { borderColor: "transparent" },
          "50%": { borderColor: "white" },
        },
      },
      animation: {
        "fade-in-up": "fadeInUp 0.3s ease-out forwards",
        typewriter: "typewriter 1.2s steps(16) 1s forwards",
        blink: "blink 0.7s step-end infinite",
      },
    },
  },
  plugins: [],
};
