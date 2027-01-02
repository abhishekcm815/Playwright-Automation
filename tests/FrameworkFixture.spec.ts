
import { test, expect } from '../fixtures/frameworkFixtures';

test.use({
  storageState: {
    cookies: [],
    origins: []
  }
});

test('Verify UI and API fixtures', async ({
  page,
  loginPage,
  homePage,
  api
}) => {


  await loginPage.navigateToLoginPage();
  await loginPage.enterEmail(process.env.TEST_EMAIL!);
  await loginPage.enterPassword(process.env.TEST_PASSWORD!);
  await loginPage.clickLogin();
  await expect(page).toHaveURL(/route=account\/account/);
  await homePage.verifyHomePage();
  const response = await api.get('/booking');
  expect(response.status()).toBe(200);
  console.log('API Status:', response.status());
});
