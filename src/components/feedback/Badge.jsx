import React from 'react';

export function Badge({ children, tone = 'accent' }) {
  const tones = {
    accent: { background: 'var(--accent-soft)', color: 'var(--cyan-400)', border: '1px solid var(--border-accent)' },
    success: { background: 'var(--success-soft)', color: 'var(--success-500)', border: '1px solid rgba(52,211,153,.3)' },
    warning: { background: 'var(--warning-soft)', color: 'var(--warning-500)', border: '1px solid rgba(251,191,36,.3)' },
    danger: { background: 'var(--danger-soft)', color: 'var(--danger-500)', border: '1px solid rgba(248,113,124,.3)' },
    neutral: { background: 'var(--bg-surface-raised)', color: 'var(--fg-secondary)', border: '1px solid var(--border-default)' },
  };
  return React.createElement('span', {
    style: {
      display: 'inline-flex', alignItems: 'center', gap: 5,
      fontFamily: 'var(--font-mono)', fontSize: 'var(--text-2xs)', fontWeight: 500,
      letterSpacing: 'var(--tracking-wide)', textTransform: 'uppercase',
      padding: '3px 9px', borderRadius: 'var(--radius-pill)', whiteSpace: 'nowrap',
      ...tones[tone],
    },
  }, children);
}
