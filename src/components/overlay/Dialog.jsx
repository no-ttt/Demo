import React, { useEffect } from 'react';

export function Dialog({ open, onClose, title, children, width = 440 }) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => { if (e.key === 'Escape') onClose && onClose(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  return React.createElement('div', {
    style: {
      position: 'fixed', inset: 0, zIndex: 100,
      background: 'rgba(5,7,12,0.72)', backdropFilter: 'blur(var(--blur-sm))',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
    },
    onClick: (e) => { if (e.target === e.currentTarget) onClose && onClose(); },
  }, React.createElement('div', {
    style: {
      width, maxWidth: '92vw', maxHeight: '90vh', overflowY: 'auto', background: 'var(--bg-surface)',
      border: '1px solid var(--border-default)', borderRadius: 'var(--radius-lg)',
      boxShadow: 'var(--shadow-lg), var(--shadow-glow-sm)', padding: 'var(--space-8)',
    },
  },
    title && React.createElement('div', {
      style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-5)' },
    },
      React.createElement('h3', { style: { margin: 0, fontFamily: 'var(--font-display)', fontSize: 'var(--text-lg)', color: 'var(--fg-primary)' } }, title),
      React.createElement('button', {
        onClick: onClose,
        style: { border: 'none', background: 'none', color: 'var(--fg-muted)', fontSize: 18, cursor: 'pointer' },
      }, '✕')
    ),
    children
  ));
}
