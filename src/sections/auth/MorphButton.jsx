import React from 'react';
import { Icon } from '../../components/core/Icon';

export function MorphButton({ label, onComplete, onValidate, full = true }) {
  const [state, setState] = React.useState('idle'); // idle | loading | done

  function handleClick() {
    if (state !== 'idle') return;
    if (onValidate && !onValidate()) return;
    setState('loading');
    setTimeout(() => setState('done'), 850);
    setTimeout(() => { onComplete && onComplete(); }, 1350);
  }

  const collapsed = state !== 'idle';
  return (
    <button
      onClick={handleClick}
      style={{
        display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
        width: collapsed ? 46 : '100%', height: 46,
        borderRadius: collapsed ? '50%' : 'var(--radius-sm)',
        background: state === 'done' ? 'var(--success-500)' : 'var(--accent-default)',
        color: 'var(--fg-on-accent)', border: 'none', cursor: collapsed ? 'default' : 'pointer',
        fontWeight: 600, fontSize: 'var(--text-sm)', fontFamily: 'var(--font-body)',
        margin: collapsed ? '0 auto' : 0,
        transition: 'width 320ms var(--ease-out), border-radius 320ms var(--ease-out), background 240ms var(--ease-out)',
        boxShadow: 'var(--shadow-glow-sm)', flexShrink: 0,
      }}
    >
      {state === 'idle' && label}
      {state === 'loading' && <span style={{
        width: 18, height: 18, borderRadius: '50%', border: '2px solid rgba(4,20,20,.25)',
        borderTopColor: 'var(--fg-on-accent)', animation: 'nexora-spin 0.6s linear infinite',
      }} />}
      {state === 'done' && <Icon name="check" size={20} color="#04140f" />}
    </button>
  );
}
