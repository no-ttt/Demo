import React, { useState } from 'react';

export function Tooltip({ children, label, side = 'top' }) {
  const [show, setShow] = useState(false);
  const pos = {
    top: { bottom: '100%', left: '50%', transform: 'translateX(-50%)', marginBottom: 8 },
    bottom: { top: '100%', left: '50%', transform: 'translateX(-50%)', marginTop: 8 },
  }[side] || {};
  return React.createElement('span', {
    style: { position: 'relative', display: 'inline-flex' },
    onMouseEnter: () => setShow(true),
    onMouseLeave: () => setShow(false),
  }, children, show && React.createElement('span', {
    style: {
      position: 'absolute', ...pos, whiteSpace: 'nowrap', zIndex: 50,
      background: 'var(--ink-950)', color: 'var(--fg-primary)', border: '1px solid var(--border-default)',
      fontSize: 'var(--text-2xs)', padding: '5px 9px', borderRadius: 'var(--radius-xs)',
      boxShadow: 'var(--shadow-md)', pointerEvents: 'none',
    },
  }, label));
}
