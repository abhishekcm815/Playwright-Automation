import 'dotenv/config';
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: '.',

  // Run tests in parallel
  fullyParallel: true,
  workers: 2,
  // Fail the build if test.only is accidentally committed
  forbidOnly: !!process.env.CI,

  // Retry failed tests in CI
  retries: process.env.CI ? 2 : 0,

  // Number of parallel workers
  

  // Reporter configuration
reporter: [
  ['list'],
  ['html', {
    outputFolder: 'playwright-report',
    open: 'never'
  }]
],

  // Common settings for all tests
  use: {
    baseURL: 'https://naveenautomationlabs.com',
    headless: true,
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    trace: 'retain-on-failure',
    actionTimeout: 10000,
    navigationTimeout: 30000
  },

  // Browser configuration
projects: [
  {
    name: 'setup',
    testMatch: /auth\.setup\.ts/
  },
  {
    name: 'chromium',
    dependencies: ['setup'],
    use: {
      ...devices['Desktop Chrome'],
      channel: 'chrome',
      storageState: 'playwright/.auth/user.json'
    }
  },
  {
    name: 'firefox',
    dependencies: ['setup'],
    use: {
      ...devices['Desktop Firefox'],
      storageState: 'playwright/.auth/user.json'
    }
  },
  {
    name: 'webkit',
    dependencies: ['setup'],
    use: {
      ...devices['Desktop Safari'],
      storageState: 'playwright/.auth/user.json'
    }
  }
]
});
