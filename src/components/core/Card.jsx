import React from 'react';

export function Card({ children, padding = 'lg', glow = false, hover = false, selected = false, onClick, style = {} }) {
  const paddings = { sm: 'var(--space-4)', md: 'var(--space-5)', lg: 'var(--space-6)', xl: 'var(--space-8)' };
  const restingBorder = selected || glow ? 'var(--border-accent)' : 'var(--border-subtle)';
  return React.createElement('div', {
    onClick,
    style: {
      background: 'var(--bg-surface)',
      border: `1px solid ${restingBorder}`,
      borderRadius: 'var(--radius-lg)',
      padding: paddings[padding],
      boxShadow: selected ? 'var(--shadow-glow-md)' : glow ? 'var(--shadow-glow-sm)' : 'var(--shadow-sm)',
      transition: `all var(--duration-base) var(--ease-out)`,
      ...style,
    },
    onMouseEnter: hover ? (e) => { e.currentTarget.style.borderColor = 'var(--border-accent)'; e.currentTarget.style.transform = 'translateY(-2px)'; } : undefined,
    onMouseLeave: hover ? (e) => { e.currentTarget.style.borderColor = restingBorder; e.currentTarget.style.transform = 'none'; } : undefined,
  }, children);
}
