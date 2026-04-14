import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
export function Input({ label, value, onChange, type = 'text', placeholder, autoComplete, }) {
    return (_jsxs("label", { className: "stack", style: { gap: 6 }, children: [_jsx("span", { className: "hint", children: label }), _jsx("input", { className: "input", value: value, onChange: (e) => onChange(e.target.value), type: type, placeholder: placeholder, autoComplete: autoComplete })] }));
}
