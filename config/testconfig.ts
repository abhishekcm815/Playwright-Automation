
export const testConfig = {
  baseURL:
    process.env.BASE_URL ??
    'https://naveenautomationlabs.com/opencart',

  apiBaseURL:
    process.env.API_BASE_URL ??
    'https://restful-booker.herokuapp.com',

  timeout: 30000,

  navigationTimeout: 30000,

  retries: process.env.CI ? 2 : 0,

  workers: process.env.CI ? 2 : undefined,

  isCI: Boolean(process.env.CI)
};
