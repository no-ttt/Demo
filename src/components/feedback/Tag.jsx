import React from 'react';

export function Tag({ children, onRemove }) {
  return React.createElement('span', {
    style: {
      display: 'inline-flex', alignItems: 'center', gap: 6,
      background: 'var(--bg-surface-raised)', border: '1px solid var(--border-default)',
      color: 'var(--fg-secondary)', fontFamily: 'var(--font-body)', fontSize: 'var(--text-xs)',
      padding: '4px 8px 4px 10px', borderRadius: 'var(--radius-sm)',
    },
  }, children, onRemove && React.createElement('button', {
    onClick: onRemove,
    style: { border: 'none', background: 'none', color: 'var(--fg-muted)', cursor: 'pointer', fontSize: 12, lineHeight: 1, padding: 2 },
  }, '✕'));
}
