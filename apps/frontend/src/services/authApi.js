import { api } from './apiClient';
export const authApi = {
    async register(input) {
        const resp = await api.post('/auth/register', input);
        return resp.data;
    },
    async login(input) {
        const resp = await api.post('/auth/login', input);
        return resp.data;
    },
    async logout() {
        await api.post('/auth/logout');
    },
    async me() {
        const resp = await api.get('/users/me');
        return resp.data;
    },
    async admin() {
        const resp = await api.get('/users/admin');
        return resp.data;
    },
};
