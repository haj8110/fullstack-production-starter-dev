import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useState } from 'react';
import { Button } from '../components/ui/Button';
import { useAuth } from '../hooks/useAuth';
import { authApi } from '../services/authApi';
export function DashboardPage() {
    const { user, isLoading } = useAuth();
    const [adminMessage, setAdminMessage] = useState(null);
    const [error, setError] = useState(null);
    useEffect(() => {
        setAdminMessage(null);
        setError(null);
    }, [user?.id]);
    return (_jsxs("div", { className: "grid", style: { marginTop: 18 }, children: [_jsxs("div", { className: "card", children: [_jsx("h1", { className: "title", children: "Dashboard" }), _jsx("p", { className: "subtitle", children: "You\u2019re authenticated. Try the protected endpoints." }), _jsx("div", { style: { height: 14 } }), isLoading ? (_jsx("div", { className: "hint", children: "Loading\u2026" })) : (_jsxs("div", { className: "stack", children: [_jsxs("div", { className: "pill", children: ["Signed in as ", _jsx("strong", { children: user?.email }), " (", user?.role, ")"] }), _jsxs("div", { className: "row", style: { justifyContent: 'flex-start' }, children: [_jsx(Button, { variant: "secondary", onClick: async () => {
                                            setError(null);
                                            try {
                                                const res = await authApi.me();
                                                setAdminMessage(`GET /users/me OK: ${res.user.email} (${res.user.role})`);
                                            }
                                            catch (err) {
                                                setError(err?.response?.data?.error?.message ?? 'Request failed.');
                                            }
                                        }, children: "Call /users/me" }), _jsx(Button, { onClick: async () => {
                                            setError(null);
                                            try {
                                                const res = await authApi.admin();
                                                setAdminMessage(res.message);
                                            }
                                            catch (err) {
                                                setError(err?.response?.data?.error?.message ?? 'Admin request failed.');
                                            }
                                        }, children: "Call /users/admin" })] }), adminMessage ? _jsx("div", { className: "card", style: { padding: 12 }, children: adminMessage }) : null, error ? _jsx("div", { className: "error", children: error }) : null] }))] }), _jsxs("div", { className: "card", children: [_jsx("h3", { style: { marginTop: 0 }, children: "Next steps" }), _jsxs("div", { className: "stack", children: [_jsx("div", { className: "hint", children: "- Add pagination, filters, and list views" }), _jsx("div", { className: "hint", children: "- Add email verification + password resets" }), _jsx("div", { className: "hint", children: "- Add audit logging and rate limiting" }), _jsx("div", { className: "hint", children: "- Add tests + CI" })] })] })] }));
}
