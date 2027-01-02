
import { test as base, expect } from '@playwright/test';

import { LoginPage } from '../pages/LoginPage';
import { HomePage } from '../pages/HomePage';
import { ApiClient } from '../utils/ApiClient';

type FrameworkFixtures = {
  loginPage: LoginPage;
  homePage: HomePage;
  api: ApiClient;
  authToken: string;
};

export const test = base.extend<FrameworkFixtures>({

  // UI fixtures
  loginPage: async ({ page }, use) => {
    const login = new LoginPage(page);
    await use(login);
  },

  homePage: async ({ page }, use) => {
    const home = new HomePage(page);
    await use(home);
  },

  // API fixture
api: async ({ request }, use) => {
  const client = new ApiClient(request);
  await use(client);
},
  // Authentication fixture
  authToken: async ({ api }, use) => {
    const token = await api.getAuthToken();
    await use(token);
  }

});

export { expect };
