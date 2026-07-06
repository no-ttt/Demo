import React, { useState } from 'react';

export function Select({ label, value, onChange, options = [], disabled = false }) {
  const [open, setOpen] = useState(false);
  const current = options.find((o) => o.value === value) || options[0];
  return React.createElement(
    'div',
    { style: { display: 'flex', flexDirection: 'column', gap: 6, position: 'relative', width: '100%' } },
    label && React.createElement('label', { style: { fontSize: 'var(--text-xs)', color: 'var(--fg-secondary)', fontWeight: 500 } }, label),
    React.createElement('button', {
      type: 'button',
      disabled,
      onClick: () => setOpen((o) => !o),
      style: {
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        background: 'var(--bg-inset)', border: `1px solid ${open ? 'var(--border-accent)' : 'var(--border-default)'}`,
        borderRadius: 'var(--radius-sm)', padding: '10px 12px', color: 'var(--fg-primary)',
        fontSize: 'var(--text-sm)', fontFamily: 'var(--font-body)', cursor: 'pointer', width: '100%',
        boxShadow: open ? 'var(--shadow-glow-sm)' : 'none',
      },
    }, current ? current.label : 'Select…', React.createElement('span', { style: { color: 'var(--fg-muted)', fontSize: 10, transform: open ? 'rotate(180deg)' : 'none' } }, '▾')),
    open && React.createElement('div', {
      style: {
        position: 'absolute', top: '100%', left: 0, right: 0, marginTop: 4, zIndex: 20,
        background: 'var(--bg-surface-raised)', border: '1px solid var(--border-default)',
        borderRadius: 'var(--radius-sm)', boxShadow: 'var(--shadow-md)', overflow: 'hidden',
      },
    }, options.map((o) => React.createElement('div', {
      key: o.value,
      onClick: () => { onChange && onChange(o.value); setOpen(false); },
      style: {
        padding: '9px 12px', fontSize: 'var(--text-sm)', color: 'var(--fg-primary)', cursor: 'pointer',
        background: o.value === value ? 'var(--accent-soft)' : 'transparent',
      },
      onMouseEnter: (e) => { e.currentTarget.style.background = 'var(--bg-surface-hover)'; },
      onMouseLeave: (e) => { e.currentTarget.style.background = o.value === value ? 'var(--accent-soft)' : 'transparent'; },
    }, o.label)))
  );
}
