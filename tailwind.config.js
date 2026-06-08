module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./src/app/**/*.{js,jsx,ts,tsx}",
    "./src/components/**/*.{js,jsx,ts,tsx}",
  ],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        primary: "#6366F1",
        secondary: "#4F46E5",
        darkBg: "#111827",
        lightBg: "#F9FAFB",
        darkText: "#E5E7EB",
        lightText: "#111827",
      },
    },
  },
  plugins: [],
};
