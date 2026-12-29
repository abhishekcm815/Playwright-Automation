import 'dotenv/config';
import { defineConfig, devices } from '@playwright/test';
import { testConfig } from './config/testconfig';

export default defineConfig({
  testDir: '.',
    timeout: testConfig.timeout,

  retries: testConfig.retries,

  workers: testConfig.workers,

  use: {
    baseURL: testConfig.baseURL,
    actionTimeout: testConfig.timeout,
    navigationTimeout: testConfig.navigationTimeout,
    headless: true,
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    trace: 'retain-on-failure'
  },

  // Run tests in parallel
  fullyParallel: true,
  
  // Fail the build if test.only is accidentally committed
  forbidOnly: !!process.env.CI,

  

  // Reporter configuration
reporter: [
  ['list'],
  ['html', {
    outputFolder: 'playwright-report',
    open: 'never'
  }]
],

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
  }
]
});
