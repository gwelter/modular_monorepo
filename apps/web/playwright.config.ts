import { defineConfig, devices } from "@playwright/test";

const isCI = Boolean(process.env.CI);

const API_PORT = 3100;
const WEB_PORT = 5174;
const apiUrl = `http://localhost:${API_PORT}`;
const webUrl = `http://localhost:${WEB_PORT}`;

export default defineConfig({
  testDir: "e2e",
  forbidOnly: isCI,
  retries: isCI ? 2 : 0,
  reporter: isCI ? [["github"], ["html", { open: "never" }]] : "list",
  use: {
    baseURL: webUrl,
    trace: "on-first-retry",
  },
  projects: [{ name: "chromium", use: devices["Desktop Chrome"] }],
  // Separate ports and a separate database, so tests never touch development data, even while
  // `dev` is running.
  webServer: [
    {
      command: "pnpm start:test",
      cwd: "../api",
      url: `${apiUrl}/health/ready`,
      env: { PORT: String(API_PORT), CORS_ORIGINS: webUrl },
      reuseExistingServer: false,
    },
    {
      command: `pnpm exec vite --mode e2e --port ${WEB_PORT}`,
      url: webUrl,
      env: { VITE_API_URL: apiUrl },
      reuseExistingServer: false,
    },
  ],
});
