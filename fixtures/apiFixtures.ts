import { test as base, expect } from '@playwright/test';
import { ApiClient } from '../utils/ApiClient';

type ApiFixtures = {
  api: ApiClient;
  authToken: string;
};

export const test = base.extend<ApiFixtures>({
api: async ({ request }, use) => {
  const client = new ApiClient(request);
  await use(client);
},

  authToken: async ({ api }, use) => {
    const token = await api.getAuthToken();
    await use(token);
  }
});

export { expect };