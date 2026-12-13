import { fileURLToPath } from "node:url";

import tailwindcss from "@tailwindcss/vite";
import { tanstackRouter } from "@tanstack/router-plugin/vite";
import react from "@vitejs/plugin-react";
import { loadEnv } from "vite";
import { defineConfig } from "vitest/config";

const envDir = fileURLToPath(new URL("../..", import.meta.url));

export default defineConfig(({ command, mode }) => {
  // VITE_API_URL is baked into the bundle, so a build without it would only fail in the browser.
  if (command === "build" && !loadEnv(mode, envDir).VITE_API_URL) {
    throw new Error("VITE_API_URL is required to build the web app");
  }

  return {
    envDir,
    // Playwright runs its own server, possibly next to `dev`. They must not share a cache.
    cacheDir: mode === "e2e" ? "node_modules/.vite-e2e" : undefined,
    plugins: [
      // Must come before the React plugin.
      tanstackRouter({ target: "react", autoCodeSplitting: true }),
      react(),
      tailwindcss(),
    ],
    resolve: {
      alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) },
    },
    // The API allows this exact origin (CORS_ORIGINS), so never fall back to another port.
    server: { port: 5173, strictPort: true },
    test: {
      environment: "jsdom",
      include: ["tests/**/*.test.{ts,tsx}"],
      setupFiles: ["tests/setup.ts"],
    },
  };
});
