import { test, expect } from '../fixtures/apiFixtures';
import { request } from 'http';
import { ApiClient } from '../utils/ApiClient';
import bookingData from '../test-data/bookingData.json';
import Ajv from 'ajv';
import { bookingSchema } from '../schemas/bookingSchema';
import { apiAssertions } from '../utils/apiAssertions';
import { Booking } from '../types/booking.types';

const ajv = new Ajv();
const booking: Booking = bookingData.bookingData[0];


  // Initialize reusable API client
test('Verify GET booking API', async ({ api }) => {

  const getResponse = await api.get('/booking');

  await apiAssertions.verifyStatusCode(getResponse, 200);

  await apiAssertions.verifyHeader(
    getResponse,
    'content-type',
    'application/json'
  );

  const responseBody = await getResponse.json();

  expect(Array.isArray(responseBody)).toBeTruthy();

});

for (const booking of bookingData.bookingData) {
  test(`Create booking for ${booking.firstname}`, async ({ api }) => {

    const response = await api.post('/booking', booking);

    expect(response.status()).toBe(200);

const responseBody = await response.json();

const validate = ajv.compile(bookingSchema);
const isValid = validate(responseBody);

expect(isValid).toBeTruthy();

if (!isValid) {
  console.log(validate.errors);
}
  });
}

test('Verify GET booking by ID API', async ({ request }) => {

  // Create booking
  const bookingData = {
    firstname: 'Abhishek',
    lastname: 'Kumar',
    totalprice: 1500,
    depositpaid: true,
    bookingdates: {
      checkin: '2026-12-25',
      checkout: '2026-12-30'
    },
    additionalneeds: 'Breakfast'
  };

  const postResponse = await request.post(
    'https://restful-booker.herokuapp.com/booking',
    {
      data: bookingData
    }
  );

  expect(postResponse.status()).toBe(200);

  const postResponseBody = await postResponse.json();

  // Capture booking ID
  const bookingId = postResponseBody.bookingid;

  console.log('Created Booking ID:', bookingId);

  // GET booking using booking ID
  const getResponse = await request.get(
    `https://restful-booker.herokuapp.com/booking/${bookingId}`
  );

  // Validate GET response
  expect(getResponse.status()).toBe(200);

  const getResponseBody = await getResponse.json();

  // Validate booking details
  expect(getResponseBody.firstname).toBe(bookingData.firstname);
  expect(getResponseBody.lastname).toBe(bookingData.lastname);
  expect(getResponseBody.totalprice).toBe(bookingData.totalprice);
  expect(getResponseBody.depositpaid).toBe(true);
  expect(getResponseBody.additionalneeds).toBe('Breakfast');

  console.log('GET Booking Response:', getResponseBody);

});

test('Verify PUT booking API', async ({ api, authToken }) => {

  // Create booking
  const createResponse = await api.post('/booking', {
    firstname: 'Abhishek',
    lastname: 'Test',
    totalprice: 1500,
    depositpaid: true,
    bookingdates: {
      checkin: '2026-01-01',
      checkout: '2026-01-05'
    },
    additionalneeds: 'Breakfast'
  });

  expect(createResponse.status()).toBe(200);

  const createBody = await createResponse.json();
  const bookingId = createBody.bookingid;

  // Update booking
  const updateResponse = await api.put(`/booking/${bookingId}`, {
    firstname: 'Updated',
    lastname: 'User',
    totalprice: 2000,
    depositpaid: false,
    bookingdates: {
      checkin: '2026-02-01',
      checkout: '2026-02-05'
    },
    additionalneeds: 'Lunch'
  }, authToken);

  expect(updateResponse.status()).toBe(200);

  const updatedBody = await updateResponse.json();

  expect(updatedBody.firstname).toBe('Updated');
  expect(updatedBody.lastname).toBe('User');
  expect(updatedBody.totalprice).toBe(2000);
  expect(updatedBody.additionalneeds).toBe('Lunch');
});
test('Verify PATCH booking API', async ({ api, authToken }) => {

  // Create booking
  const createResponse = await api.post('/booking', {
    firstname: 'Abhishek',
    lastname: 'Test',
    totalprice: 1500,
    depositpaid: true,
    bookingdates: {
      checkin: '2026-01-01',
      checkout: '2026-01-05'
    },
    additionalneeds: 'Breakfast'
  });

  expect(createResponse.status()).toBe(200);

  const createBody = await createResponse.json();
  const bookingId = createBody.bookingid;

  // Update only firstname and totalprice
  const patchResponse = await api.patch(
    `/booking/${bookingId}`,
    {
      firstname: 'UpdatedAbhishek',
      totalprice: 2500
    },
    authToken
  );

  expect(patchResponse.status()).toBe(200);

  const updatedBody = await patchResponse.json();

  // Verify updated fields
  expect(updatedBody.firstname).toBe('UpdatedAbhishek');
  expect(updatedBody.totalprice).toBe(2500);

  // Verify unchanged fields
  expect(updatedBody.lastname).toBe('Test');
  expect(updatedBody.additionalneeds).toBe('Breakfast');
});

test('Verify DELETE booking API', async ({ api, authToken }) => {

  // Create a booking
  const createResponse = await api.post('/booking', {
    firstname: 'Abhishek',
    lastname: 'Test',
    totalprice: 1500,
    depositpaid: true,
    bookingdates: {
      checkin: '2026-01-01',
      checkout: '2026-01-05'
    },
    additionalneeds: 'Breakfast'
  });

  expect(createResponse.status()).toBe(200);

  const responseBody = await createResponse.json();
  const bookingId = responseBody.bookingid;

  // Delete the booking
  const deleteResponse = await api.delete(
    `/booking/${bookingId}`,
    authToken
  );

  expect(deleteResponse.status()).toBe(201);

  // Verify booking is deleted
  const getResponse = await api.get(`/booking/${bookingId}`);

  expect(getResponse.status()).toBe(404);
});

test('Verify API authentication', async ({ api }) => {
  const token = await api.getAuthToken();

  expect(token).toBeTruthy();

  console.log('API authentication successful');
});

test('Verify authentication fixture', async ({ authToken }) => {
  expect(authToken).toBeTruthy();

  console.log('Authentication token generated through fixture');
});

test('Verify API response headers and response time', async ({ api }) => {

  const startTime = Date.now();

  const response = await api.get('/booking');

  const endTime = Date.now();

  const responseTime = endTime - startTime;

  // Validate status code
  expect(response.status()).toBe(200);

  // Validate Content-Type
  const headers = response.headers();

  expect(headers['content-type']).toContain('application/json');

  // Validate response time
  console.log(`API Response Time: ${responseTime} ms`);

  expect(responseTime).toBeLessThan(5000);
});

test('Verify GET booking with invalid ID', async ({ api }) => {
  const response = await api.get('/booking/999999999');

  expect(response.status()).toBe(404);
});

test('Verify GET booking with non-numeric ID', async ({ api }) => {
  const response = await api.get('/booking/invalid');

  expect(response.status()).toBe(404);
});

test('Verify API authentication with invalid credentials', async ({ request }) => {
  const response = await request.post(
    'https://restful-booker.herokuapp.com/auth',
    {
      data: {
        username: 'wronguser',
        password: 'wrongpassword'
      }
    }
  );

  expect(response.status()).toBe(200);

  const responseBody = await response.json();

  expect(responseBody.reason).toBe('Bad credentials');
});