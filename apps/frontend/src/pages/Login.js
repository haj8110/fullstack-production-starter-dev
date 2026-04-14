import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { useAuth } from '../hooks/useAuth';
export function LoginPage() {
    const nav = useNavigate();
    const { login } = useAuth();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState(null);
    const [isSubmitting, setIsSubmitting] = useState(false);
    return (_jsxs("div", { className: "grid", children: [_jsxs("div", { className: "card", children: [_jsx("h1", { className: "title", children: "Welcome back" }), _jsx("p", { className: "subtitle", children: "Login to your dashboard." }), _jsx("div", { style: { height: 14 } }), _jsxs("form", { className: "stack", onSubmit: async (e) => {
                            e.preventDefault();
                            setError(null);
                            setIsSubmitting(true);
                            try {
                                await login({ email, password });
                                nav('/dashboard');
                            }
                            catch (err) {
                                setError(err?.response?.data?.error?.message ?? 'Login failed.');
                            }
                            finally {
                                setIsSubmitting(false);
                            }
                        }, children: [_jsx(Input, { label: "Email", value: email, onChange: setEmail, autoComplete: "email", placeholder: "you@company.com" }), _jsx(Input, { label: "Password", value: password, onChange: setPassword, type: "password", autoComplete: "current-password", placeholder: "\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022" }), error ? _jsx("div", { className: "error", children: error }) : null, _jsxs("div", { className: "row", children: [_jsx(Button, { type: "submit", disabled: isSubmitting, children: isSubmitting ? 'Logging in…' : 'Login' }), _jsxs("span", { className: "hint", children: ["New here? ", _jsx(Link, { to: "/register", children: "Create an account" })] })] })] })] }), _jsx("div", { className: "card", children: _jsxs("div", { className: "stack", children: [_jsxs("div", { children: [_jsx("h3", { style: { margin: 0 }, children: "Production-ready auth" }), _jsx("p", { className: "hint", style: { marginTop: 6 }, children: "Access token + rotating refresh token (httpOnly cookie). RBAC middleware included." })] }), _jsx("div", { className: "pill", children: "Tip: run with Docker for Postgres" }), _jsxs("div", { className: "hint", children: ["API URL: ", _jsx("code", { children: import.meta.env.VITE_API_URL ?? 'http://localhost:4000' })] })] }) })] }));
}
