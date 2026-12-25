import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './e2e',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  reporter: 'list',
  use: {
    baseURL: 'http://localhost:3000',
    trace: 'on-first-retry',
    // The site follows the system theme, and Playwright emulates a light one
    // by default: run in dark, the site's primary theme, unless a test says so.
    colorScheme: 'dark',
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
      testIgnore: /performance\.spec\.ts/,
    },
    {
      // Timing budgets are measured alone, after every other test has finished,
      // one test at a time, so parallel workers don't skew the numbers.
      name: 'performance',
      use: { ...devices['Desktop Chrome'] },
      testMatch: /performance\.spec\.ts/,
      dependencies: ['chromium'],
      fullyParallel: false,
    },
  ],
  webServer: {
    command: 'npm run dev',
    url: 'http://localhost:3000',
    reuseExistingServer: !process.env.CI,
    // `next dev` can take well over 2 min to boot and compile on slow disks
    timeout: 300_000,
  },
});
