import { defineConfig } from "oxfmt";

export default defineConfig({
  printWidth: 100,
  sortImports: {},
  ignorePatterns: [
    "pnpm-lock.yaml",
    "Architecture.md",
    "**/dist/**",
    "**/routeTree.gen.ts",
    "apps/api/migrations/**",
    "packages/design-tokens/tokens.css",
  ],
});
