import { test as setup, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { getRequiredEnv } from '../../utils/envUtils';

const authFile = 'playwright/.auth/user.json';

setup('Authenticate user', async ({ page }) => {

    setup.setTimeout(90000);
  const loginPage = new LoginPage(page);
  
  await loginPage.navigateToLoginPage();

  await loginPage.enterEmail(getRequiredEnv('TEST_EMAIL'));
  await loginPage.enterPassword(getRequiredEnv('TEST_PASSWORD'));

  await loginPage.clickLogin();

  await expect(page.locator('#content').getByRole('heading', {
    name: 'My Account'
  })).toBeVisible();

  await page.context().storageState({ path: authFile });

});