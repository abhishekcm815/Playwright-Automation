
import { Page, Locator } from '@playwright/test';


export class LoginPage {

  readonly page: Page;
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;

  constructor(page: Page) {
    this.page = page;

    this.emailInput = page.locator('#input-email');
    this.passwordInput = page.locator('#input-password');
    this.loginButton = page.locator('input[value="Login"]');
  }


async navigateToLoginPage() {
    await this.page.goto(
        '/opencart/index.php?route=account/login',
        {
            waitUntil: 'domcontentloaded',
            timeout: 60000
        }
    );

    await this.page.locator('#input-email').waitFor({
        state: 'visible',
        timeout: 15000
    });
}
  
  async enterEmail(email: string) {
    await this.emailInput.fill(email);
  }

  async enterPassword(password: string) {
    await this.passwordInput.fill(password);
  }

  async clickLogin() {
    await this.loginButton.click();
  }
}
