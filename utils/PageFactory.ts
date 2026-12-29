
import { Page } from '@playwright/test';

import { LoginPage } from '../pages/LoginPage';
import { HomePage } from '../pages/HomePage';

export class PageFactory {

  static getLoginPage(page: Page): LoginPage {
    return new LoginPage(page);
  }

  static getHomePage(page: Page): HomePage {
    return new HomePage(page);
  }
}
