import React, { useState } from 'react';

export function Input({
  label,
  placeholder,
  value,
  onChange,
  type = 'text',
  error,
  hint,
  icon = null,
  mono = false,
  disabled = false,
}) {
  const [focused, setFocused] = useState(false);
  return React.createElement(
    'div',
    { style: { display: 'flex', flexDirection: 'column', gap: 6, width: '100%' } },
    label && React.createElement('label', {
      style: { fontSize: 'var(--text-xs)', color: 'var(--fg-secondary)', fontWeight: 500 },
    }, label),
    React.createElement('div', {
      style: {
        display: 'flex', alignItems: 'center', gap: 8,
        background: 'var(--bg-inset)',
        border: `1px solid ${error ? 'var(--danger-500)' : focused ? 'var(--border-accent)' : 'var(--border-default)'}`,
        borderRadius: 'var(--radius-sm)',
        padding: '10px 12px',
        boxShadow: focused ? 'var(--shadow-glow-sm)' : 'none',
        transition: `all var(--duration-fast) var(--ease-out)`,
        opacity: disabled ? 0.5 : 1,
      },
    },
      icon && React.createElement('span', { style: { color: 'var(--fg-muted)', display: 'flex' } }, icon),
      React.createElement('input', {
        type, value, placeholder, disabled,
        onFocus: () => setFocused(true),
        onBlur: () => setFocused(false),
        onChange: (e) => onChange && onChange(e.target.value, e),
        style: {
          border: 'none', outline: 'none', background: 'transparent', width: '100%',
          color: 'var(--fg-primary)',
          fontFamily: mono ? 'var(--font-mono)' : 'var(--font-body)',
          fontSize: 'var(--text-sm)',
        },
      })
    ),
    error && React.createElement('span', { style: { fontSize: 'var(--text-2xs)', color: 'var(--danger-500)' } }, error),
    !error && hint && React.createElement('span', { style: { fontSize: 'var(--text-2xs)', color: 'var(--fg-muted)' } }, hint)
  );
}
