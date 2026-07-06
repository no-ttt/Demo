import React from 'react';

/** @typedef {'primary'|'secondary'|'ghost'|'danger'} ButtonVariant */

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  icon = null,
  iconRight = null,
  disabled = false,
  full = false,
  onClick,
  type = 'button',
}) {
  const sizes = {
    sm: { padding: '8px 14px', fontSize: 'var(--text-xs)', gap: '6px' },
    md: { padding: '11px 20px', fontSize: 'var(--text-sm)', gap: '8px' },
    lg: { padding: '14px 26px', fontSize: 'var(--text-base)', gap: '10px' },
  };

  const variants = {
    primary: {
      background: 'var(--accent-default)',
      color: 'var(--fg-on-accent)',
      border: '1px solid var(--accent-default)',
      boxShadow: 'var(--shadow-glow-sm)',
    },
    secondary: {
      background: 'var(--bg-surface-raised)',
      color: 'var(--fg-primary)',
      border: '1px solid var(--border-default)',
      boxShadow: 'none',
    },
    ghost: {
      background: 'transparent',
      color: 'var(--fg-secondary)',
      border: '1px solid transparent',
      boxShadow: 'none',
    },
    danger: {
      background: 'var(--danger-soft)',
      color: 'var(--danger-500)',
      border: '1px solid rgba(248,113,124,0.35)',
      boxShadow: 'none',
    },
  };

  const style = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontFamily: 'var(--font-body)',
    fontWeight: 600,
    borderRadius: 'var(--radius-sm)',
    cursor: disabled ? 'not-allowed' : 'pointer',
    transition: `all var(--duration-fast) var(--ease-out)`,
    width: full ? '100%' : 'auto',
    opacity: disabled ? 0.45 : 1,
    ...sizes[size],
    ...variants[variant],
  };

  return React.createElement(
    'button',
    {
      type,
      disabled,
      onClick,
      style,
      onMouseEnter: (e) => {
        if (disabled) return;
        if (variant === 'primary') e.currentTarget.style.background = 'var(--accent-hover)';
        if (variant === 'secondary') e.currentTarget.style.background = 'var(--bg-surface-hover)';
        if (variant === 'ghost') e.currentTarget.style.background = 'var(--bg-surface)';
      },
      onMouseLeave: (e) => {
        e.currentTarget.style.background = variants[variant].background;
      },
      onMouseDown: (e) => { if (!disabled) e.currentTarget.style.transform = 'scale(0.97)'; },
      onMouseUp: (e) => { e.currentTarget.style.transform = 'scale(1)'; },
    },
    icon && React.createElement('span', { style: { display: 'inline-flex', marginRight: sizes[size].gap } }, icon),
    children,
    iconRight && React.createElement('span', { style: { display: 'inline-flex', marginLeft: sizes[size].gap } }, iconRight)
  );
}
