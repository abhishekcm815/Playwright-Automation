import { APIResponse } from '@playwright/test';

export function logApiRequest(
  method: string,
  url: string,
  data?: object
): void {
  console.log('========== API REQUEST ==========');
  console.log('Method:', method);
  console.log('URL:', url);

  if (data) {
    console.log('Request Body:', JSON.stringify(data, null, 2));
  }

  console.log('=================================');
}

export function logApiResponse(response: APIResponse): void {
  console.log('========== API RESPONSE ==========');
  console.log('URL:', response.url());
  console.log('Status:', response.status());
  console.log('Response Headers:', response.headers());
  console.log('=================================');
}