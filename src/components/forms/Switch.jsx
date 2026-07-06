import React from 'react';

export function Switch({ checked = false, onChange, disabled = false, label }) {
  return React.createElement(
    'label',
    { style: { display: 'inline-flex', alignItems: 'center', gap: 10, cursor: disabled ? 'not-allowed' : 'pointer', opacity: disabled ? 0.5 : 1 } },
    React.createElement('span', {
      onClick: () => !disabled && onChange && onChange(!checked),
      style: {
        width: 38, height: 22, borderRadius: 'var(--radius-pill)', position: 'relative', flexShrink: 0,
        background: checked ? 'var(--accent-default)' : 'var(--bg-inset)',
        border: `1px solid ${checked ? 'var(--accent-default)' : 'var(--border-default)'}`,
        transition: `background var(--duration-fast) var(--ease-out)`,
      },
    }, React.createElement('span', {
      style: {
        position: 'absolute', top: 2, left: checked ? 18 : 2,
        width: 16, height: 16, borderRadius: '50%', background: checked ? 'var(--fg-on-accent)' : 'var(--fg-muted)',
        transition: `left var(--duration-fast) var(--ease-out)`,
      },
    })),
    label && React.createElement('span', { style: { fontSize: 'var(--text-sm)', color: 'var(--fg-secondary)' } }, label)
  );
}
