import React from 'react';
import { Card } from '../../components/core/Card';
import { Badge } from '../../components/feedback/Badge';
import { Button } from '../../components/core/Button';
import { Icon } from '../../components/core/Icon';

function NetworkNode({ topPct, leftPct, ringSize, delay }) {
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

function useHeroCountUp(target, duration = 1200) {
  const [value, setValue] = React.useState(0);
  React.useEffect(() => {
    let raf; const start = performance.now();
    const tick = (now) => {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setValue(target * eased);
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, duration]);
  return value;
}

function Sparkline() {
  const base = [30, 45, 38, 60, 52, 70, 64, 80, 74, 92, 85, 98];
  const [grown, setGrown] = React.useState(false);
  const [bars, setBars] = React.useState(base);

  React.useEffect(() => {
    const id = requestAnimationFrame(() => requestAnimationFrame(() => setGrown(true)));
    return () => cancelAnimationFrame(id);
  }, []);

  React.useEffect(() => {
    const iv = setInterval(() => {
      setBars((prev) => {
        const next = prev.slice(1);
        const last = next[next.length - 1];
        const nudged = Math.max(20, Math.min(100, last + (Math.random() * 16 - 8)));
        next.push(Math.round(nudged));
        return next;
      });
    }, 1800);
    return () => clearInterval(iv);
  }, []);

  return (
    <div style={{ display: 'flex', alignItems: 'flex-end', gap: 4, height: 56 }}>
      {bars.map((h, i) => (
        <div key={i} style={{
          width: 7, height: grown ? `${h}%` : '0%', borderRadius: 2,
          background: i === bars.length - 1 ? 'var(--cyan-400)' : 'var(--ink-600)',
          boxShadow: i === bars.length - 1 ? '0 0 8px var(--cyan-400)' : 'none',
          transition: `height 600ms var(--ease-out) ${i * 35}ms`,
        }} />
      ))}
    </div>
  );
}

function StatusRow({ name, latency }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 0', borderTop: '1px solid var(--border-subtle)' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 'var(--text-xs)', color: 'var(--fg-secondary)' }}>
        <span style={{ width: 7, height: 7, borderRadius: '50%', background: 'var(--success-500)', boxShadow: '0 0 6px var(--success-500)', animation: 'nexora-node-breathe 2.2s ease-in-out infinite' }} />
        {name}
      </div>
      <span style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-2xs)', color: 'var(--fg-muted)' }}>{latency}</span>
    </div>
  );
}

function HeroDashboard() {
  const uptime = useHeroCountUp(99.98);
  const latencyBase = useHeroCountUp(42);
  const [latencyJitter, setLatencyJitter] = React.useState(0);

  React.useEffect(() => {
    const iv = setInterval(() => setLatencyJitter(Math.round(Math.random() * 6 - 3)), 1800);
    return () => clearInterval(iv);
  }, []);

  const latency = Math.max(1, Math.round(latencyBase) + (latencyBase >= 42 ? latencyJitter : 0));

  return (
    <Card glow padding="lg" style={{ width: '100%', maxWidth: 380, textAlign: 'left', backdropFilter: 'blur(6px)', background: 'rgba(13,18,32,0.82)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
        <span style={{ display: 'flex', alignItems: 'center', gap: 7, fontFamily: 'var(--font-display)', fontWeight: 600, color: 'var(--fg-primary)', fontSize: 'var(--text-sm)' }}>
          <span style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--success-500)', boxShadow: '0 0 6px var(--success-500)', animation: 'nexora-node-breathe 1.8s ease-in-out infinite' }} />
          系統健康總覽
        </span>
        <Badge tone="success">All systems go</Badge>
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 16 }}>
        <div>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-lg)', color: 'var(--cyan-400)' }}>{uptime.toFixed(2)}%</div>
          <div style={{ fontSize: 'var(--text-2xs)', color: 'var(--fg-muted)' }}>Uptime · 30d</div>
        </div>
        <div>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-lg)', color: 'var(--fg-primary)' }}>{latency}ms</div>
          <div style={{ fontSize: 'var(--text-2xs)', color: 'var(--fg-muted)' }}>p95 latency</div>
        </div>
        <div>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-lg)', color: 'var(--fg-primary)' }}>0</div>
          <div style={{ fontSize: 'var(--text-2xs)', color: 'var(--fg-muted)' }}>Active alerts</div>
        </div>
      </div>
      <Sparkline />
      <div style={{ marginTop: 10 }}>
        <StatusRow name="API Gateway" latency="38ms" />
        <StatusRow name="Auth Service" latency="21ms" />
        <StatusRow name="Payments Worker" latency="55ms" />
      </div>
    </Card>
  );
}

export function Hero({ onSubscribe }) {
  const nodes = [
    { topPct: 9.0, leftPct: 38.0, ringSize: 34, delay: '0s' },
    { topPct: 43.3, leftPct: 70.3, ringSize: 56, delay: '.5s' },
    { topPct: 20.0, leftPct: 84.4, ringSize: 42, delay: '1.1s' },
    { topPct: 58.0, leftPct: 48.0, ringSize: 40, delay: '.8s' },
  ];
  // Positioned to stay clear of the stacked heading/copy/dashboard once the
  // layout switches to a single narrow column — the desktop set above is
  // tuned for the wide two-column layout and would otherwise land on top
  // of the text.
  const mobileNodes = [
    { topPct: 3.0, leftPct: 12.0, ringSize: 26, delay: '0s' },
    { topPct: 4.5, leftPct: 82.0, ringSize: 20, delay: '.7s' },
  ];
  return (
    <section className="section-pad" style={{
      position: 'relative', paddingTop: 120, paddingBottom: 100, overflow: 'hidden',
      backgroundImage: [
        'radial-gradient(ellipse 700px 380px at 50% 0%, rgba(34,211,238,.16), transparent 70%)',
        'linear-gradient(var(--border-subtle) 1px, transparent 1px)',
        'linear-gradient(90deg, var(--border-subtle) 1px, transparent 1px)',
      ].join(','),
      backgroundSize: 'auto, 48px 48px, 48px 48px',
    }}>
      <div className="hero-decor-desktop" style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
        <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }} viewBox="0 0 100 100" preserveAspectRatio="none">
          <line x1="38" y1="9" x2="48" y2="58" stroke="var(--border-accent)" strokeWidth="0.15" vectorEffect="non-scaling-stroke" />
          <line x1="48" y1="58" x2="70.3" y2="43.3" stroke="var(--border-accent)" strokeWidth="0.15" vectorEffect="non-scaling-stroke" />
          <line x1="70.3" y1="43.3" x2="84.4" y2="20" stroke="var(--border-accent)" strokeWidth="0.15" vectorEffect="non-scaling-stroke" />
        </svg>
        {nodes.map((n, i) => <NetworkNode key={i} {...n} />)}
      </div>
      <div className="hero-decor-mobile" style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
        {mobileNodes.map((n, i) => <NetworkNode key={i} {...n} />)}
      </div>
      <div data-reveal className="hero-row" style={{
        position: 'relative', maxWidth: 1200, margin: '0 auto', gap: 48,
      }}>
        <div className="hero-copy" style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 22, maxWidth: 560 }}>
          <Badge tone="accent">● 即時監控中 · 4 個服務節點</Badge>
          <h1 className="hero-heading" style={{
            fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 'var(--text-4xl)',
            lineHeight: 'var(--leading-tight)', letterSpacing: 'var(--tracking-tight)',
            color: 'var(--fg-primary)', margin: 0,
          }}>
            雲端基礎設施，<br />盡在掌握。
          </h1>
          <p style={{ fontSize: 'var(--text-md)', color: 'var(--fg-secondary)', lineHeight: 'var(--leading-relaxed)', margin: 0 }}>
            即時監控、智慧警報、事件時間軸 — 一個平台掌握所有服務的健康狀態，問題發生前先發現。
          </p>
          <div className="hero-actions" style={{ gap: 12, marginTop: 4 }}>
            <Button variant="primary" size="lg" onClick={() => onSubscribe('Pro')} icon={<Icon name="zap" size={18} />}>立即訂閱</Button>
            <Button variant="secondary" size="lg" iconRight={<Icon name="arrow-right" size={18} />} onClick={() => {
              const el = document.getElementById('features');
              if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 72, behavior: 'smooth' });
            }}>觀看展示</Button>
          </div>
        </div>
        <HeroDashboard />
      </div>
    </section>
  );
}
