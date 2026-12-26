import { test, expect } from '../fixtures/testFixtures';
import testdata from '../test-data/testdata.json';
import { getRequiredEnv } from '../utils/envUtils';

test.use({
  storageState: {
    cookies: [],
    origins: []
  }
});

const email = getRequiredEnv('TEST_EMAIL');
const password = getRequiredEnv('TEST_PASSWORD');

test('Verify login and logout with valid credentials', async ({ loginPage, homePage }) => {

  await test.step('Navigate to login page', async () => {
    await loginPage.navigateToLoginPage();
  });

  await test.step('Enter valid credentials', async () => {
    await loginPage.enterEmail(email);
    await loginPage.enterPassword(password);
  });

  await test.step('Click login and verify account page', async () => {
    await loginPage.clickLogin();
      await homePage.verifyHomePage();
  });

  await test.step('Logout from application', async () => {
    await homePage.logout();
    await expect(loginPage.page).toHaveURL(/route=account\/logout/);
  });

});