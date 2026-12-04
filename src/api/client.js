const rawBaseUrl = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api/v1';
export const API_BASE_URL = rawBaseUrl.replace(/\/+$/, '');

const responseCache = new Map();
const inflightRequests = new Map();

/**
 * Performs a GET request against the Navbharat backend REST API and unwraps ApiResponse.data.
 * Deduplicates simultaneous in-flight GET calls to the same path.
 */
export async function apiGet(path, options = {}) {
  const { skipCache = false } = options;
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  const url = `${API_BASE_URL}${normalizedPath}`;

  if (!skipCache && responseCache.has(url)) {
    return responseCache.get(url);
  }

  if (!skipCache && inflightRequests.has(url)) {
    return inflightRequests.get(url);
  }

  const requestPromise = (async () => {
    const response = await fetch(url, {
      method: 'GET',
      headers: {
        Accept: 'application/json',
      },
    });

    let payload = null;
    try {
      payload = await response.json();
    } catch {
      payload = null;
    }

    if (!response.ok || (payload && payload.success === false)) {
      const errorMessage =
        payload?.message || `API request failed (${response.status}) for ${normalizedPath}`;
      throw new Error(errorMessage);
    }

    const data = payload && Object.prototype.hasOwnProperty.call(payload, 'data')
      ? payload.data
      : payload;

    responseCache.set(url, data);
    return data;
  })().finally(() => {
    inflightRequests.delete(url);
  });

  inflightRequests.set(url, requestPromise);
  return requestPromise;
}

export function clearApiCache(prefix) {
  if (!prefix) {
    responseCache.clear();
    return;
  }
  for (const key of responseCache.keys()) {
    if (key.includes(prefix)) {
      responseCache.delete(key);
    }
  }
}

