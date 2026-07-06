import React from 'react';

export function Checkbox({ label, checked = false, onChange, disabled = false }) {
  return React.createElement(
    'label',
    { style: { display: 'inline-flex', alignItems: 'center', gap: 9, cursor: disabled ? 'not-allowed' : 'pointer', opacity: disabled ? 0.5 : 1 } },
    React.createElement('span', {
      onClick: () => !disabled && onChange && onChange(!checked),
      style: {
        width: 18, height: 18, borderRadius: 5, flexShrink: 0,
        border: `1px solid ${checked ? 'var(--accent-default)' : 'var(--border-default)'}`,
        background: checked ? 'var(--accent-default)' : 'var(--bg-inset)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        transition: `all var(--duration-fast) var(--ease-out)`,
      },
    }, checked && React.createElement('span', { style: { color: 'var(--fg-on-accent)', fontSize: 12, fontWeight: 700, lineHeight: 1 } }, '✓')),
    label && React.createElement('span', { style: { fontSize: 'var(--text-sm)', color: 'var(--fg-secondary)' } }, label)
  );
}
