import React from 'react';

export function IconButton({ icon, size = 'md', variant = 'secondary', disabled = false, onClick, label }) {
  const sizes = { sm: 32, md: 38, lg: 46 };
  const variants = {
    secondary: { background: 'var(--bg-surface-raised)', border: '1px solid var(--border-default)', color: 'var(--fg-primary)' },
    ghost: { background: 'transparent', border: '1px solid transparent', color: 'var(--fg-secondary)' },
    primary: { background: 'var(--accent-default)', border: '1px solid var(--accent-default)', color: 'var(--fg-on-accent)' },
  };
  const dim = sizes[size];
  return React.createElement(
    'button',
    {
      'aria-label': label,
      disabled,
      onClick,
      style: {
        width: dim, height: dim,
        display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
        borderRadius: 'var(--radius-sm)',
        cursor: disabled ? 'not-allowed' : 'pointer',
        opacity: disabled ? 0.4 : 1,
        transition: `background var(--duration-fast) var(--ease-out)`,
        ...variants[variant],
      },
      onMouseEnter: (e) => { if (!disabled) e.currentTarget.style.background = 'var(--bg-surface-hover)'; },
      onMouseLeave: (e) => { e.currentTarget.style.background = variants[variant].background; },
    },
    icon
  );
}
