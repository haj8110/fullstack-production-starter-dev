import { jsx as _jsx } from "react/jsx-runtime";
import { useEffect, useMemo, useState } from 'react';
import { AuthContext } from './AuthContext';
import { authApi } from '../services/authApi';
import { setAccessToken } from '../services/apiClient';
export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    useEffect(() => {
        let alive = true;
        (async () => {
            let nextUser = null;
            try {
                // This will 401 until login; that's expected. If you have a refresh cookie,
                // the interceptor will refresh and retry.
                const me = await authApi.me();
                nextUser = me.user;
            }
            catch {
                nextUser = null;
            }
            if (!alive)
                return;
            setUser(nextUser);
            setIsLoading(false);
        })();
        return () => {
            alive = false;
        };
    }, []);
    const value = useMemo(() => ({
        user,
        isAuthenticated: Boolean(user),
        isLoading,
        async login(input) {
            const resp = await authApi.login(input);
            setAccessToken(resp.accessToken);
            setUser(resp.user);
        },
        async register(input) {
            await authApi.register(input);
        },
        async logout() {
            await authApi.logout();
            setAccessToken(null);
            setUser(null);
        },
    }), [user, isLoading]);
    return _jsx(AuthContext.Provider, { value: value, children: children });
}
