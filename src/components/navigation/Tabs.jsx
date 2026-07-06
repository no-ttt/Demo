import React, { useState } from 'react';

export function Tabs({ tabs = [], defaultValue, onChange }) {
  const [active, setActive] = useState(defaultValue || (tabs[0] && tabs[0].value));
  const select = (v) => { setActive(v); onChange && onChange(v); };
  return React.createElement('div', { style: { display: 'flex', flexDirection: 'column', gap: 14 } },
    React.createElement('div', {
      style: { display: 'flex', gap: 4, background: 'var(--bg-inset)', padding: 4, borderRadius: 'var(--radius-sm)', width: 'fit-content' },
    }, tabs.map((t) => React.createElement('button', {
      key: t.value,
      onClick: () => select(t.value),
      style: {
        border: 'none', cursor: 'pointer', fontFamily: 'var(--font-body)', fontWeight: 500,
        fontSize: 'var(--text-xs)', padding: '7px 16px', borderRadius: 'var(--radius-xs)',
        background: active === t.value ? 'var(--bg-surface-raised)' : 'transparent',
        color: active === t.value ? 'var(--fg-primary)' : 'var(--fg-muted)',
        boxShadow: active === t.value ? 'var(--shadow-sm)' : 'none',
        transition: `all var(--duration-fast) var(--ease-out)`,
      },
    }, t.label))),
    tabs.map((t) => active === t.value && React.createElement('div', { key: t.value }, t.content))
  );
}
