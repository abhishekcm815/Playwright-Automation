import { test, expect } from '@playwright/test';

test('Demonstrate retry mechanism', async ({ page }) => {
  const retryNumber = test.info().retry;

  console.log(`Current retry number: ${retryNumber}`);

  await page.goto('/');

  await expect(page).toHaveTitle(/Your Store/i);
});