import { defineConfig } from "oxlint";

export default defineConfig({
  plugins: ["eslint", "typescript", "unicorn", "oxc", "import"],
  categories: {
    correctness: "error",
    suspicious: "warn",
  },
  rules: {
    eqeqeq: "error",
    "no-console": "warn",
    "typescript/consistent-type-imports": "error",
    "typescript/no-explicit-any": "error",
    "import/no-cycle": "error",
    // CSS and other side-effect imports are intentional.
    "import/no-unassigned-import": "off",
  },
  overrides: [
    {
      files: ["apps/web/**", "apps/mobile/**", "packages/queries/**"],
      plugins: ["react", "jsx-a11y"],
      rules: {
        "react/rules-of-hooks": "error",
        "react/exhaustive-deps": "error",
        // The automatic JSX runtime does not need React in scope.
        "react/react-in-jsx-scope": "off",
        // Navigation libraries take render functions, e.g. headerRight.
        "react/no-unstable-nested-components": ["warn", { allowAsProps: true }],
        // expo-status-bar takes a string.
        "react/style-prop-object": ["warn", { allow: ["StatusBar"] }],
      },
    },
    {
      files: ["scripts/**", "packages/*/scripts/**"],
      rules: { "no-console": "off" },
    },
  ],
  ignorePatterns: [
    "**/dist/**",
    "**/.expo/**",
    "**/routeTree.gen.ts",
    "apps/web/src/components/ui/**",
  ],
});
