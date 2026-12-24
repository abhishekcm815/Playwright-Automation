
import { test, expect } from '../fixtures/testFixtures';
import testdata from '../test-data/testdata.json';

test('OpenCart login page test', async ({ loginPage, }) => {

  // Navigate to login page
  await loginPage.navigateToLoginPage();

  // Verify login page elements
  await expect(loginPage.emailInput).toBeVisible();
  await expect(loginPage.passwordInput).toBeVisible();
  await expect(loginPage.loginButton).toBeVisible();

});

test('Verify login with valid credentials', async ({ loginPage,homePage }) => {

  await loginPage.navigateToLoginPage();

  await loginPage.enterEmail(testdata.validUser.email);
  await loginPage.enterPassword(testdata.validUser.password);
  await loginPage.clickLogin();

  await homePage.verifyHomePage();


  await homePage.logout();


  await expect(loginPage.page).toHaveURL(/route=account\/logout/);

});

test('Verify login with invalid credentials', async ({ loginPage }) => {

  await loginPage.navigateToLoginPage();

  await loginPage.enterEmail(testdata.invalidUser.email);
  await loginPage.enterPassword(testdata.invalidUser.password);

  await loginPage.clickLogin();

  await expect(loginPage.page.locator('.alert-danger')).toBeVisible();

});