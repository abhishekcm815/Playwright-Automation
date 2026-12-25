import { test, expect } from '../fixtures/apiFixtures';
import { request } from 'http';
import { ApiClient } from '../utils/ApiClient';
import bookingData from '../test-data/bookingData.json';
import Ajv from 'ajv';
import { bookingSchema } from '../schemas/bookingSchema';

const ajv = new Ajv();

test('Verify end-to-end API chaining', async ({ api, authToken }) => {

  // 1. Create booking
const createResponse = await api.post(
  '/booking',
  bookingData.bookingData[0]
);

expect(createResponse.status()).toBe(200);

  const createBody = await createResponse.json();
  const bookingId = createBody.bookingid;

  console.log('Created Booking ID:', bookingId);

  // 2. Update booking
  const updateResponse = await api.put(
    `/booking/${bookingId}`,
    {
      firstname: 'UpdatedAbhishek',
      lastname: 'Automation',
      totalprice: 2000,
      depositpaid: false,
      bookingdates: {
        checkin: '2026-02-01',
        checkout: '2026-02-05'
      },
      additionalneeds: 'Lunch'
    },
    authToken
  );

  expect(updateResponse.status()).toBe(200);

  // 3. Retrieve booking
  const getResponse = await api.get(`/booking/${bookingId}`);

  expect(getResponse.status()).toBe(200);

  const getBody = await getResponse.json();

  expect(getBody.firstname).toBe('UpdatedAbhishek');
  expect(getBody.totalprice).toBe(2000);

  // 4. Delete booking
  const deleteResponse = await api.delete(
    `/booking/${bookingId}`,
    authToken
  );

  expect(deleteResponse.status()).toBe(201);

  // 5. Verify deletion
  const verifyDeleteResponse = await api.get(`/booking/${bookingId}`);

  expect(verifyDeleteResponse.status()).toBe(404);

  console.log('API chaining completed successfully');
});