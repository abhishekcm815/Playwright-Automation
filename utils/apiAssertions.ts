import { APIResponse, expect } from '@playwright/test';

export class ApiAssertions {

  static async verifyStatusCode(
    response: APIResponse,
    expectedStatus: number
  ): Promise<void> {
    expect(response.status()).toBe(expectedStatus);
  }

  static async verifyResponseTime(
    responseTime: number,
    maxTime: number
  ): Promise<void> {
    expect(responseTime).toBeLessThan(maxTime);
  }

  static async verifyHeader(
    response: APIResponse,
    headerName: string,
    expectedValue: string
  ): Promise<void> {
    const headers = response.headers();

    expect(headers[headerName.toLowerCase()]).toContain(expectedValue);
  }
}