import { test, expect } from '@playwright/test';

test('Retry test when temporary failure occurs', async ({ page }) => {

  const retryCount = test.info().retry;

  console.log(`Test execution attempt: ${retryCount + 1}`);

  await page.goto('https://naveenautomationlabs.com/opencart');

  // Simulate a temporary failure on the first attempt
  if (retryCount === 0) {
    throw new Error('Simulated temporary failure');
  }

  // This assertion runs on the retry
  await expect(page).toHaveTitle(/Your Store/i);

});