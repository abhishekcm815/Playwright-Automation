import { test, expect } from '@playwright/test';

test('Handle multiple tabs', async ({ browser }) => {

  // Create browser context
  const context = await browser.newContext();

  // Open first tab
  const page1 = await context.newPage();

  await page1.goto('https://www.google.com');

  console.log('First Tab Title:', await page1.title());

  // Open second tab
  const page2 = await context.newPage();

  await page2.goto('https://www.wikipedia.org');

  console.log('Second Tab Title:', await page2.title());

  // Validate both tabs
  await expect(page1).toHaveTitle(/Google/i);
  await expect(page2).toHaveTitle(/Wikipedia/i);

  // Close context and its pages
  await context.close();
});