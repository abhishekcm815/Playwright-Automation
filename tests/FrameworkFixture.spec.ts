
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

  // UI fixture
  await loginPage.navigateToLoginPage();

  await homePage.verifyHomePage();

  // API fixture
  const response = await api.get('/booking');

  expect(response.status()).toBe(200);

  // Log API response
  console.log('API Status:', response.status());

});
