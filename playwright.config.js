// @ts-check
const { defineConfig, devices } = require('@playwright/test');

/**
 * @see https://playwright.dev/docs/test-configuration
 */
module.exports = defineConfig({
  testDir: './tests',
  testMatch: '**/*.js',
  fullyParallel: false,
  forbidOnly: !!process.env.CI,
  retries: 0, // No retries to ensure all tests run once
  workers: 1, // Sequential execution to avoid conflicts with Output.md
  reporter: './reporter.js',
  timeout: 120000, // 120 seconds per test (increased for slow website)
  quiet: false,
  use: {
    baseURL: 'https://tamil.changathi.com/',
    trace: 'on-first-retry',
    headless: true,
    viewport: { width: 1280, height: 720 },
    screenshot: 'only-on-failure',
    actionTimeout: 30000, // 30 seconds for actions (increased for long inputs)
  },

  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
});
