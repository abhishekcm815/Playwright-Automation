import { test, expect } from '@playwright/test';

test('Verify authenticated user access', async ({ page }) => {

  await page.goto('opencart/index.php?route=account/account');

  await expect(
    page.locator('#content').getByRole('heading', {
      name: 'My Account'
    })
  ).toBeVisible();

  await expect(
    page.getByRole('link', { name: 'Logout' })
  ).toBeVisible();

});