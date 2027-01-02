import { test as base, expect } from '@playwright/test';
import { apiClient } from '../utils/apiClient';

type ApiFixtures = {
  api: apiClient;
  authToken: string;
};

export const test = base.extend<ApiFixtures>({
  api: async ({ request }, use) => {
    const ApiClient = new apiClient(request);
    await use(ApiClient);
  },

  authToken: async ({ api }, use) => {
    const token = await api.getAuthToken();
    await use(token);
  }
});

export { expect };