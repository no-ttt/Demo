import React from 'react';

export function Radio({ label, checked = false, onChange, disabled = false, name }) {
  return React.createElement(
    'label',
    { style: { display: 'inline-flex', alignItems: 'center', gap: 9, cursor: disabled ? 'not-allowed' : 'pointer', opacity: disabled ? 0.5 : 1 } },
    React.createElement('span', {
      onClick: () => !disabled && onChange && onChange(true),
      style: {
        width: 18, height: 18, borderRadius: '50%', flexShrink: 0,
        border: `1px solid ${checked ? 'var(--accent-default)' : 'var(--border-default)'}`,
        background: 'var(--bg-inset)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
      },
    }, checked && React.createElement('span', { style: { width: 9, height: 9, borderRadius: '50%', background: 'var(--accent-default)' } })),
    label && React.createElement('span', { style: { fontSize: 'var(--text-sm)', color: 'var(--fg-secondary)' } }, label)
  );
}
