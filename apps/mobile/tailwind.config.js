const { colors, fontSizes, radius, spacingUnit } = require("@repo/design-tokens");
const nativewind = require("nativewind/preset");

// NativeWind 4 is built on Tailwind 3, so unlike the web app it still needs a JS config.
// Colors point at the CSS variables in tokens.css, which is what makes dark mode switch them.
/** @type {import("tailwindcss").Config} */
module.exports = {
  content: ["./src/**/*.{ts,tsx}"],
  presets: [nativewind],
  darkMode: "class",
  theme: {
    extend: {
      colors: Object.fromEntries(Object.keys(colors.light).map((name) => [name, `var(--${name})`])),
      borderRadius: {
        sm: `${radius - 4}px`,
        md: `${radius - 2}px`,
        lg: `${radius}px`,
        xl: `${radius + 4}px`,
      },
      fontSize: Object.fromEntries(
        Object.entries(fontSizes).map(([name, { size, lineHeight }]) => [
          name,
          [`${size}px`, `${lineHeight}px`],
        ]),
      ),
      spacing: Object.fromEntries(
        Array.from({ length: 25 }, (_, step) => [step, `${step * spacingUnit}px`]),
      ),
    },
  },
};
