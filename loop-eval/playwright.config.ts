import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  // Directory where test files live
  testDir: "./tests",

  // Run all tests in parallel for speed; each test logs in independently
  fullyParallel: true,

  // Fail the build on CI if test.only() was accidentally committed
  forbidOnly: !!process.env.CI,

  // Retry failed tests once on CI to reduce flakiness from transient network issues
  retries: process.env.CI ? 1 : 0,

  // Limit parallel workers on CI to avoid resource contention
  workers: process.env.CI ? 2 : undefined,

  reporter: [
    ["list"],            // Readable output in the terminal
    ["html", { open: "never" }], // HTML report saved to playwright-report/
  ],

  use: {
    // Base URL so tests can use relative paths if needed
    baseURL: "https://animated-gingersnap-8cf7f2.netlify.app",

    // Capture trace on first retry to help debug flaky tests
    trace: "on-first-retry",

    // Screenshot on failure for debugging
    screenshot: "only-on-failure",

    // Reasonable action/navigation timeouts
    actionTimeout: 10_000,
    navigationTimeout: 15_000,
  },

  projects: [
    {
      name: "chromium",
      use: { ...devices["Desktop Chrome"] },
    },
  ],
});
