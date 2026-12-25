import { test, expect } from '@playwright/test';

test('Mock API response using Playwright', async ({ page }) => {

  // Intercept the users API request
  await page.route('https://jsonplaceholder.typicode.com/users', async route => {

    // Mock response data
    const mockUsers = [
      {
        id: 1,
        name: 'Abhishek',
        username: 'abhishek',
        email: 'abhishek@test.com'
      },
      {
        id: 2,
        name: 'Rahul',
        username: 'rahul',
        email: 'rahul@test.com'
      }
    ];

    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify(mockUsers)
    });
  });

  // Navigate to a page that requests the API
  await page.goto('https://jsonplaceholder.typicode.com/users');

  // Validate mocked response
  await expect(page.locator('body')).toContainText('Abhishek');
  await expect(page.locator('body')).toContainText('Rahul');
});