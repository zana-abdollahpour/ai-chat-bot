// src/api/client.ts
import ky, { HTTPError, type KyInstance } from 'ky';

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:3000';

function getAuthToken(): string | null {
  return localStorage.getItem('access_token');
}

export class ApiError extends Error {
  status: number;
  code: string;
  details?: unknown;

  constructor(
    status: number,
    code: string,
    message: string,
    details?: unknown
  ) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.code = code;
    this.details = details;
  }
}

function createClient(): KyInstance {
  return ky.create({
    prefix: API_BASE_URL,
    timeout: 30_000,
    retry: {
      limit: 2,
      methods: ['get', 'put', 'head', 'delete', 'options', 'trace'],
      statusCodes: [408, 413, 429, 500, 502, 503, 504],
    },
    hooks: {
      beforeRequest: [
        ({ options }) => {
          const token = getAuthToken();
          if (token) {
            options.headers.set('Authorization', `Bearer ${token}`);
          }
          options.headers.set('Accept', 'application/json');
        },
      ],

      afterResponse: [
        async ({ response }) => {
          if (!response.ok) {
            let body: any = null;
            try {
              body = await response.clone().json();
            } catch {
              body = await response
                .clone()
                .text()
                .catch(() => null);
            }
            throw new ApiError(
              response.status,
              body?.code ?? 'unknown_error',
              body?.message ?? response.statusText,
              body
            );
          }

          return response;
        },
      ],

      beforeError: [
        ({ error }) => {
          // `error` here is always an HTTPError (ky wraps non-2xx and
          // network failures). If it already carries an ApiError cause,
          // pass it through; otherwise convert it.
          if (error instanceof HTTPError) {
            const apiErr = (error as any).cause as ApiError | undefined;
            if (apiErr instanceof ApiError) {
              return apiErr as unknown as typeof error;
            }
          }

          const apiErr = new ApiError(
            (error as HTTPError).response?.status ?? 0,
            'request_failed',
            error.message
          );
          return apiErr as unknown as typeof error;
        },
      ],
    },
  });
}

export const apiClient = createClient();
