// Standard Playwright E2E configuration (ready to run after installing @playwright/test).
// Usage: npx playwright test
// Requires isolated staging frontend (E2E_BASE_URL), backend (E2E_API_URL), and staging credentials via env vars.
const { defineConfig } = require("@playwright/test");

module.exports = defineConfig({
  testDir: "./e2e",
  timeout: 30000,
  retries: 0,
  use: {
    baseURL: process.env.E2E_BASE_URL || "http://127.0.0.1:3012",
    trace: "retain-on-failure",
    screenshot: "only-on-failure",
  },
  projects: [
    { name: "desktop-chrome", use: { viewport: { width: 1280, height: 720 } } },
    { name: "mobile-chrome", use: { viewport: { width: 390, height: 844 } } },
  ],
});
