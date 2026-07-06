import React from 'react';
import { Icon } from '../../components/core/Icon';
import { Button } from '../../components/core/Button';

export function SentScreen({ icon = 'mail-check', title, desc, detail, primaryLabel, onPrimary, onResend }) {
  const [show, setShow] = React.useState(false);
  React.useEffect(() => { const id = requestAnimationFrame(() => setShow(true)); return () => cancelAnimationFrame(id); }, []);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: 16 }}>
      <div style={{
        width: 64, height: 64, borderRadius: '50%', background: 'var(--success-soft)',
        border: '1px solid rgba(52,211,153,.4)', display: 'flex', alignItems: 'center', justifyContent: 'center',
        transform: show ? 'scale(1)' : 'scale(0.4)', opacity: show ? 1 : 0,
        transition: 'transform 480ms cubic-bezier(0.34, 1.56, 0.64, 1), opacity 320ms var(--ease-out)',
      }}>
        <Icon name={icon} size={30} color="var(--success-500)" />
      </div>
      <h1 style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 'var(--text-xl)', color: 'var(--fg-primary)', margin: 0 }}>{title}</h1>
      <p style={{ color: 'var(--fg-secondary)', fontSize: 'var(--text-sm)', margin: 0, maxWidth: 300, lineHeight: 'var(--leading-normal)' }}>{desc}</p>
      {detail && <div style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', color: 'var(--cyan-400)', background: 'var(--bg-inset)', padding: '8px 14px', borderRadius: 'var(--radius-sm)' }}>{detail}</div>}
      <Button variant="primary" full onClick={onPrimary}>{primaryLabel}</Button>
      {onResend && <a onClick={onResend} style={{ fontSize: 'var(--text-xs)', color: 'var(--fg-muted)', cursor: 'pointer' }}>沒收到信件？重新寄送</a>}
    </div>
  );
}
