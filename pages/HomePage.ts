import { Page, Locator } from '@playwright/test';

export class HomePage {
  readonly page: Page;
  readonly logoutLink: Locator;
  readonly accountHeading: Locator;

  constructor(page: Page) {
    this.page = page;
    this.logoutLink = page.getByRole('link', { name: 'Logout' });
    this.accountHeading = page.locator('#content').getByRole('heading', {
      name: 'My Account'
    });
  }

  async verifyHomePage() {
    await this.accountHeading.waitFor({ state: 'visible' });
  }

  async logout() {
    await this.logoutLink.hover();
    await this.logoutLink.click();
  }
}