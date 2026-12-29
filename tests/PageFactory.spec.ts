
import { test, expect } from '@playwright/test';
import { PageFactory } from '../utils/PageFactory';

test.use({
  storageState: {
    cookies: [],
    origins: []
  }
});

test('Verify Page Factory pattern', async ({ page }) => {

  const loginPage = PageFactory.getLoginPage(page);

  await loginPage.navigateToLoginPage();

  await expect(loginPage.emailInput).toBeVisible();
  await expect(loginPage.passwordInput).toBeVisible();
  await expect(loginPage.loginButton).toBeVisible();

  console.log('Page Factory pattern executed successfully');

});
