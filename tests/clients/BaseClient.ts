import { APIRequestContext, APIResponse, test } from '@playwright/test';

/** Shared request helpers. Every call is wrapped in a named step so reports show what ran. */
export abstract class BaseClient {
  constructor(protected readonly request: APIRequestContext) {}

  protected async send(
    method: 'get' | 'post' | 'put' | 'patch' | 'delete',
    url: string,
    options: { data?: unknown; headers?: Record<string, string> } = {},
  ): Promise<APIResponse> {
    return test.step(`${method.toUpperCase()} ${url}`, async () => {
      const response = await this.request[method](url, options);
      if (!response.ok() && process.env.API_DEBUG) {
        console.log(`${method.toUpperCase()} ${url} -> ${response.status()}\n${await response.text()}`);
      }
      return response;
    });
  }
}
