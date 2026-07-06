import React from 'react';
import Link from 'next/link';

function AuthTransition({ transitionKey, children }) {
  const [entered, setEntered] = React.useState(false);
  React.useEffect(() => {
    setEntered(false);
    const id1 = requestAnimationFrame(() => {
      const id2 = requestAnimationFrame(() => setEntered(true));
      AuthTransition._raf = id2;
    });
    return () => cancelAnimationFrame(id1);
  }, [transitionKey]);
  return (
    <div style={{
      opacity: entered ? 1 : 0,
      transform: entered ? 'translateY(0) scale(1)' : 'translateY(10px) scale(0.985)',
      transition: 'opacity 380ms var(--ease-out), transform 380ms var(--ease-out)',
    }}>
      {children}
    </div>
  );
}

function BrandPanelNode({ topPct, leftPct, ringSize, delay }) {
  return (
    <div style={{ position: 'absolute', top: `${topPct}%`, left: `${leftPct}%`, width: 0, height: 0 }}>
      <div style={{
        position: 'absolute', top: -4, left: -4, width: 8, height: 8, borderRadius: '50%',
        background: 'var(--cyan-300)', boxShadow: '0 0 12px 2px var(--cyan-400)',
        animation: 'nexora-node-breathe 2.4s ease-in-out infinite',
      }} />
      <div style={{
        position: 'absolute', top: -ringSize / 2, left: -ringSize / 2, boxSizing: 'border-box',
        width: ringSize, height: ringSize, borderRadius: '50%', border: '1px solid var(--cyan-400)',
        animation: `nexora-pulse-ring 2.6s var(--ease-out) infinite`, animationDelay: delay,
      }} />
    </div>
  );
}

function BrandPanel() {
  const nodes = [
    { topPct: 20, leftPct: 22, ringSize: 30, delay: '0s' },
    { topPct: 62, leftPct: 70, ringSize: 46, delay: '.6s' },
    { topPct: 40, leftPct: 55, ringSize: 36, delay: '1.1s' },
  ];
  return (
    <div className="auth-brand-panel" style={{
      position: 'relative', overflow: 'hidden',
      backgroundImage: [
        'radial-gradient(ellipse 520px 420px at 30% 20%, rgba(34,211,238,.16), transparent 70%)',
        'linear-gradient(var(--border-subtle) 1px, transparent 1px)',
        'linear-gradient(90deg, var(--border-subtle) 1px, transparent 1px)',
      ].join(','),
      backgroundSize: 'auto, 44px 44px, 44px 44px',
      background: 'var(--bg-canvas)',
      flexDirection: 'column', padding: 48,
    }}>
      <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none' }} viewBox="0 0 100 100" preserveAspectRatio="none">
        <line x1="22" y1="20" x2="55" y2="40" stroke="var(--border-accent)" strokeWidth="0.15" vectorEffect="non-scaling-stroke" />
        <line x1="55" y1="40" x2="70" y2="62" stroke="var(--border-accent)" strokeWidth="0.15" vectorEffect="non-scaling-stroke" />
      </svg>
      {nodes.map((n, i) => <BrandPanelNode key={i} {...n} />)}
      <Link href="/" style={{ position: 'relative', fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 22, color: 'var(--fg-primary)', textDecoration: 'none' }}>Cirrus</Link>
      <div style={{ position: 'relative', maxWidth: 340, marginTop: 'auto', marginBottom: 60 }}>
        <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 'var(--text-xl)', color: 'var(--fg-primary)', lineHeight: 'var(--leading-tight)', margin: '0 0 12px' }}>
          雲端基礎設施，<br />盡在掌握。
        </h2>
        <p style={{ color: 'var(--fg-secondary)', fontSize: 'var(--text-sm)', lineHeight: 'var(--leading-relaxed)', margin: 0 }}>
          即時監控、智慧警報、事件時間軸 — 150+ 團隊採用的觀測平台。
        </p>
      </div>
    </div>
  );
}

export function AuthShell({ transitionKey, children }) {
  return (
    <div className="auth-shell" style={{ minHeight: '100vh', background: 'var(--bg-canvas)' }}>
      <BrandPanel />
      <div className="auth-form-panel" style={{
        display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 32,
      }}>
        <div style={{ width: '100%', maxWidth: 380 }}>
          <AuthTransition transitionKey={transitionKey}>{children}</AuthTransition>
        </div>
      </div>
    </div>
  );
}

