import axios, { type InternalAxiosRequestConfig } from 'axios';

let accessToken: string | null = null;

export function setAccessToken(token: string | null) {
  accessToken = token;
}

export function getAccessToken() {
  return accessToken;
}

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL ?? 'http://localhost:4000',
  withCredentials: true,
});

api.interceptors.request.use((config) => {
  const token = getAccessToken();
  if (token) {
    config.headers = config.headers ?? {};
    config.headers.authorization = `Bearer ${token}`;
  }
  return config;
});

let refreshPromise: Promise<string | null> | null = null;

async function refreshAccessTokenOnce(): Promise<string | null> {
  try {
    const resp = await api.post('/auth/refresh');
    const next = resp.data?.accessToken as string | undefined;
    setAccessToken(next ?? null);
    return next ?? null;
  } catch {
    setAccessToken(null);
    return null;
  }
}

api.interceptors.response.use(
  (resp) => resp,
  async (error) => {
    const status = error?.response?.status as number | undefined;
    const original = (error?.config as (InternalAxiosRequestConfig & { _retry?: boolean }) | undefined) ?? undefined;

    if (status === 401 && original && !original._retry) {
      original._retry = true;
      refreshPromise = refreshPromise ?? refreshAccessTokenOnce().finally(() => (refreshPromise = null));
      const next = await refreshPromise;
      if (!next) return Promise.reject(error);
      return api(original);
    }
    return Promise.reject(error);
  },
);

