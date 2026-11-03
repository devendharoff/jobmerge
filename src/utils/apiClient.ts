/**
 * Unified API Client with Timeout, Network Resilience, and Standardized Error Handling
 */

export class ApiError extends Error {
  public status: number;
  public code: string;
  public details?: any;

  constructor(message: string, status: number = 500, code: string = 'API_ERROR', details?: any) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.code = code;
    this.details = details;
  }
}

export interface FetchOptions extends RequestInit {
  timeoutMs?: number;
}

/**
 * Executes a network fetch with timeout and structured error extraction.
 */
export async function safeFetch<T = any>(url: string, options: FetchOptions = {}): Promise<T> {
  const { timeoutMs = 15000, ...fetchInit } = options;

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const response = await fetch(url, {
      ...fetchInit,
      signal: controller.signal,
      headers: {
        'Accept': 'application/json',
        ...(fetchInit.headers || {})
      }
    });

    clearTimeout(timeoutId);

    // Extract body if JSON
    const contentType = response.headers.get('content-type') || '';
    const isJson = contentType.includes('application/json');

    let bodyData: any = null;
    try {
      bodyData = isJson ? await response.json() : await response.text();
    } catch (_) {
      bodyData = null;
    }

    if (!response.ok) {
      const errorMessage = 
        (bodyData && typeof bodyData === 'object' && (bodyData.error || bodyData.message || bodyData.detail)) ||
        (typeof bodyData === 'string' && bodyData.length < 200 ? bodyData : null) ||
        `Request failed with status ${response.status} (${response.statusText})`;

      const errorCode = (bodyData && typeof bodyData === 'object' && bodyData.code) || `HTTP_${response.status}`;

      throw new ApiError(errorMessage, response.status, errorCode, bodyData);
    }

    return bodyData as T;
  } catch (err: any) {
    clearTimeout(timeoutId);

    if (err.name === 'AbortError') {
      throw new ApiError('Request timed out. The server took too long to respond.', 408, 'REQUEST_TIMEOUT');
    }

    if (err instanceof ApiError) {
      throw err;
    }

    // Network disconnection / offline / DNS failure
    throw new ApiError(
      'Unable to connect to the server. Please check your internet connection.',
      0,
      'NETWORK_FAILURE',
      err
    );
  }
}
