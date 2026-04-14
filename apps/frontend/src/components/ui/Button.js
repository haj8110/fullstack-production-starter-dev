import { jsx as _jsx } from "react/jsx-runtime";
export function Button({ children, onClick, type = 'button', variant = 'primary', disabled, }) {
    const className = ['button', variant !== 'primary' ? variant : null].filter(Boolean).join(' ');
    return (_jsx("button", { className: className, type: type, onClick: onClick, disabled: disabled, children: children }));
}
