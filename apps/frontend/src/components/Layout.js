import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { Button } from './ui/Button';
export function Layout({ children }) {
    const nav = useNavigate();
    const { isAuthenticated, user, logout } = useAuth();
    return (_jsxs("div", { className: "container", children: [_jsxs("div", { className: "nav", children: [_jsxs("div", { className: "brand", children: [_jsx(Link, { to: "/", children: "Fullstack Production Starter" }), _jsx("span", { className: "badge", children: "React + Express" })] }), _jsx("div", { className: "row", style: { gap: 10 }, children: isAuthenticated ? (_jsxs(_Fragment, { children: [_jsxs("span", { className: "pill", children: [user?.email, " \u2022 ", user?.role] }), _jsx(Button, { variant: "secondary", onClick: async () => {
                                        await logout();
                                        nav('/login');
                                    }, children: "Logout" })] })) : (_jsxs(_Fragment, { children: [_jsx(Button, { variant: "secondary", onClick: () => nav('/login'), children: "Login" }), _jsx(Button, { onClick: () => nav('/register'), children: "Register" })] })) })] }), children] }));
}
