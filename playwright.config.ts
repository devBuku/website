import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "tests/e2e",
  fullyParallel: false,
  // The rate limiter is per process, so one worker keeps the burst test exact.
  workers: 1,
  retries: 0,
  reporter: [["list"]],
  use: {
    baseURL: "http://localhost:3100",
    trace: "retain-on-failure",
  },
  projects: [{ name: "chromium", use: { ...devices["Desktop Chrome"] } }],
  webServer: {
    command: "pnpm build && PORT=3100 pnpm start",
    url: "http://localhost:3100",
    timeout: 180_000,
    reuseExistingServer: false,
    env: {
      RATE_LIMIT_MAX: "5",
      RATE_LIMIT_WINDOW_MS: "3000",
    },
  },
});
