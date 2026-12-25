import { test, expect } from '@playwright/test';

test('Verify API data in UI', async ({ request, page }) => {

  // 1. Fetch user details using API
  const apiResponse = await request.get(
    'https://jsonplaceholder.typicode.com/users/1'
  );

  expect(apiResponse.status()).toBe(200);

  const userData = await apiResponse.json();

  console.log('API User:', userData);

  // 2. Display API data in a simple browser page
  await page.setContent(`
    <html>
      <body>
        <h1>User Details</h1>
        <div id="name">${userData.name}</div>
        <div id="email">${userData.email}</div>
        <div id="city">${userData.address.city}</div>
      </body>
    </html>
  `);

  // 3. Validate API data through UI
  await expect(page.locator('#name')).toHaveText(userData.name);
  await expect(page.locator('#email')).toHaveText(userData.email);
  await expect(page.locator('#city')).toHaveText(userData.address.city);

  console.log('API and UI data validation successful');
});