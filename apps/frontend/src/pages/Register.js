import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { useAuth } from '../hooks/useAuth';
export function RegisterPage() {
    const nav = useNavigate();
    const { register } = useAuth();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState(null);
    const [isSubmitting, setIsSubmitting] = useState(false);
    return (_jsxs("div", { className: "grid", children: [_jsxs("div", { className: "card", children: [_jsx("h1", { className: "title", children: "Create your account" }), _jsx("p", { className: "subtitle", children: "Get a working fullstack app in minutes." }), _jsx("div", { style: { height: 14 } }), _jsxs("form", { className: "stack", onSubmit: async (e) => {
                            e.preventDefault();
                            setError(null);
                            setIsSubmitting(true);
                            try {
                                await register({ email, password });
                                nav('/login');
                            }
                            catch (err) {
                                setError(err?.response?.data?.error?.message ?? 'Registration failed.');
                            }
                            finally {
                                setIsSubmitting(false);
                            }
                        }, children: [_jsx(Input, { label: "Email", value: email, onChange: setEmail, autoComplete: "email", placeholder: "you@company.com" }), _jsx(Input, { label: "Password (min 8 chars)", value: password, onChange: setPassword, type: "password", autoComplete: "new-password", placeholder: "\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022" }), error ? _jsx("div", { className: "error", children: error }) : null, _jsxs("div", { className: "row", children: [_jsx(Button, { type: "submit", disabled: isSubmitting, children: isSubmitting ? 'Creating…' : 'Create account' }), _jsxs("span", { className: "hint", children: ["Already have one? ", _jsx(Link, { to: "/login", children: "Login" })] })] }), _jsx("div", { className: "hint", children: "This starter ships with a secure default: refresh token stored as httpOnly cookie; access token returned in response." })] })] }), _jsxs("div", { className: "card", children: [_jsx("h3", { style: { marginTop: 0 }, children: "What you get" }), _jsxs("div", { className: "stack", children: [_jsx("div", { className: "pill", children: "Clean structure (routes \u2192 controllers \u2192 services \u2192 models)" }), _jsx("div", { className: "pill", children: "Zod validation + global error handler" }), _jsx("div", { className: "pill", children: "RBAC-ready (admin-only endpoint included)" })] })] })] }));
}
