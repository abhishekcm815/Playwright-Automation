import { APIRequestContext } from '@playwright/test';
  import { getRequiredEnv } from './envUtils';
  import { logApiRequest, logApiResponse } from './apiLogger';
  import { testConfig } from '../config/testConfig';
export class ApiClient {
  readonly request: APIRequestContext;

  readonly baseURL = testConfig.apiBaseURL;

  constructor(request: APIRequestContext) {
    this.request = request;
  }

  async get(endpoint: string) {
  const url = `${this.baseURL}${endpoint}`;

  logApiRequest('GET', url);

  const response = await this.request.get(url);

  logApiResponse(response);

  return response;
}

async post(endpoint: string, data: object) {
  const url = `${this.baseURL}${endpoint}`;

  logApiRequest('POST', url, data);

  const response = await this.request.post(url, { data });

  logApiResponse(response);

  return response;
}

async put(endpoint: string, data: object, token: string) {
  const url = `${this.baseURL}${endpoint}`;

  logApiRequest('PUT', url, data);

  const response = await this.request.put(url, {
    headers: {
      Cookie: `token=${token}`
    },
    data
  });

  logApiResponse(response);

  return response;
}

async patch(endpoint: string, data: object, token: string) {
  const url = `${this.baseURL}${endpoint}`;

  logApiRequest('PATCH', url, data);

  const response = await this.request.patch(url, {
    headers: {
      Cookie: `token=${token}`
    },
    data
  });

  logApiResponse(response);

  return response;
}

 async delete(endpoint: string, token: string) {
  const url = `${this.baseURL}${endpoint}`;

  logApiRequest('DELETE', url);

  const response = await this.request.delete(url, {
    headers: {
      Cookie: `token=${token}`
    }
  });

  logApiResponse(response);

  return response;
}

// Add this method inside ApiClient class
async getAuthToken(): Promise<string> {
  const response = await this.request.post(`${this.baseURL}/auth`, {
    data: {
      username: getRequiredEnv('API_USERNAME'),
      password: getRequiredEnv('API_PASSWORD')
    }
  });

  if (!response.ok()) {
    throw new Error(
      `Authentication failed: ${response.status()} - ${await response.text()}`
    );
  }

  const responseBody = await response.json() as { token?: string };

  if (!responseBody.token) {
    throw new Error('Authentication response did not contain a token');
  }

  return responseBody.token;
}
}