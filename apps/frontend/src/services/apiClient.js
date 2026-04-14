import axios from 'axios';
let accessToken = null;
export function setAccessToken(token) {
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
let refreshPromise = null;
async function refreshAccessTokenOnce() {
    try {
        const resp = await api.post('/auth/refresh');
        const next = resp.data?.accessToken;
        setAccessToken(next ?? null);
        return next ?? null;
    }
    catch {
        setAccessToken(null);
        return null;
    }
}
api.interceptors.response.use((resp) => resp, async (error) => {
    const status = error?.response?.status;
    const original = error?.config ?? undefined;
    if (status === 401 && original && !original._retry) {
        original._retry = true;
        refreshPromise = refreshPromise ?? refreshAccessTokenOnce().finally(() => (refreshPromise = null));
        const next = await refreshPromise;
        if (!next)
            return Promise.reject(error);
        return api(original);
    }
    return Promise.reject(error);
});
