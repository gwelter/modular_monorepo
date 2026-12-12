import { defineConfig, devices } from "@playwright/test";

const isCI = Boolean(process.env.CI);

export default defineConfig({
  testDir: "e2e",
  forbidOnly: isCI,
  retries: isCI ? 2 : 0,
  reporter: isCI ? [["github"], ["html", { open: "never" }]] : "list",
  use: {
    baseURL: "http://localhost:5173",
    trace: "on-first-retry",
  },
  projects: [{ name: "chromium", use: devices["Desktop Chrome"] }],
  // Needs a migrated database. Locally, servers that are already running are reused.
  webServer: [
    {
      command: "bun --env-file=../../.env src/index.ts",
      cwd: "../api",
      url: "http://localhost:3000/health/ready",
      reuseExistingServer: !isCI,
    },
    {
      command: "pnpm dev",
      url: "http://localhost:5173",
      reuseExistingServer: !isCI,
    },
  ],
});
