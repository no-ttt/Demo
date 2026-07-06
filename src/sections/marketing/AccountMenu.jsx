'use client';

import React from 'react';
import { Badge } from '../../components/feedback/Badge.jsx';
import { Icon } from '../../components/core/Icon.jsx';

const PLAN_LABELS = { Starter: 'Starter', Pro: 'Pro' };

export function AccountMenu({ subscription, onSubscribe, onLogout }) {
  const [open, setOpen] = React.useState(false);
  const ref = React.useRef(null);

  React.useEffect(() => {
    if (!open) return;
    function onClickOutside(e) {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    }
    document.addEventListener('mousedown', onClickOutside);
    return () => document.removeEventListener('mousedown', onClickOutside);
  }, [open]);

  const planLabel = subscription ? (PLAN_LABELS[subscription.plan] || subscription.plan) : null;

  return (
    <div ref={ref} style={{ position: 'relative' }}>
      <button
        onClick={() => setOpen((o) => !o)}
        style={{
          display: 'flex', alignItems: 'center', gap: 8,
          background: 'var(--bg-surface-raised)', border: `1px solid ${open ? 'var(--border-accent)' : 'var(--border-default)'}`,
          borderRadius: 'var(--radius-pill)', padding: '6px 12px 6px 6px', cursor: 'pointer',
          color: 'var(--fg-primary)', fontFamily: 'var(--font-body)', fontSize: 'var(--text-sm)',
        }}
      >
        <span style={{
          width: 26, height: 26, borderRadius: '50%', background: 'var(--accent-soft)',
          border: '1px solid var(--border-accent)', display: 'flex', alignItems: 'center', justifyContent: 'center',
          color: 'var(--cyan-400)', flexShrink: 0,
        }}>
          <Icon name="user" size={14} />
        </span>
        我的帳戶
        <Icon name="chevron-down" size={14} color="var(--fg-muted)" />
      </button>

      {open && (
        <div style={{
          position: 'absolute', top: '100%', right: 0, marginTop: 8, zIndex: 50, width: 240,
          background: 'var(--bg-surface-raised)', border: '1px solid var(--border-default)',
          borderRadius: 'var(--radius-md)', boxShadow: 'var(--shadow-md)', overflow: 'hidden',
        }}>
          <div style={{ padding: '14px 16px', borderBottom: '1px solid var(--border-subtle)' }}>
            <div style={{ fontSize: 'var(--text-xs)', color: 'var(--fg-muted)', marginBottom: 6 }}>訂閱狀態</div>
            {subscription ? (
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <Badge tone="success">{planLabel} 訂閱中</Badge>
              </div>
            ) : (
              <Badge tone="neutral">尚未訂閱</Badge>
            )}
          </div>
          <button
            onClick={() => { setOpen(false); onSubscribe(); }}
            style={{
              width: '100%', display: 'flex', alignItems: 'center', gap: 10, padding: '12px 16px',
              background: 'none', border: 'none', cursor: 'pointer', textAlign: 'left',
              color: 'var(--fg-primary)', fontSize: 'var(--text-sm)', fontFamily: 'var(--font-body)',
            }}
            onMouseEnter={(e) => { e.currentTarget.style.background = 'var(--bg-surface-hover)'; }}
            onMouseLeave={(e) => { e.currentTarget.style.background = 'none'; }}
          >
            <Icon name="credit-card" size={16} color="var(--fg-muted)" />
            {subscription ? '管理訂閱方案' : '訂閱方案'}
          </button>
          <button
            onClick={() => { setOpen(false); onLogout(); }}
            style={{
              width: '100%', display: 'flex', alignItems: 'center', gap: 10, padding: '12px 16px',
              background: 'none', border: 'none', borderTop: '1px solid var(--border-subtle)', cursor: 'pointer', textAlign: 'left',
              color: 'var(--danger-500)', fontSize: 'var(--text-sm)', fontFamily: 'var(--font-body)',
            }}
            onMouseEnter={(e) => { e.currentTarget.style.background = 'var(--bg-surface-hover)'; }}
            onMouseLeave={(e) => { e.currentTarget.style.background = 'none'; }}
          >
            <Icon name="log-out" size={16} />
            登出
          </button>
        </div>
      )}
    </div>
  );
}
