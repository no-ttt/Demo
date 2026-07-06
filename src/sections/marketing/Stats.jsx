import React from 'react';

function useCountUp(target, active, duration = 1400) {
  const [value, setValue] = React.useState(0);
  React.useEffect(() => {
    if (!active) return;
    let raf; const start = performance.now();
    const tick = (now) => {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setValue(target * eased);
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [active, target, duration]);
  return value;
}

function StatItem({ value, decimals = 0, suffix = '', label, active }) {
  const v = useCountUp(value, active);
  return (
    <div style={{ textAlign: 'center' }}>
      <div style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-3xl)', color: 'var(--cyan-400)', textShadow: '0 0 24px var(--accent-glow)' }}>
        {v.toFixed(decimals)}{suffix}
      </div>
      <div style={{ fontSize: 'var(--text-xs)', color: 'var(--fg-muted)', marginTop: 6 }}>{label}</div>
    </div>
  );
}

export function Stats() {
  const ref = React.useRef(null);
  const [active, setActive] = React.useState(false);
  React.useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setActive(true); }, { threshold: 0.4 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return (
    <section ref={ref} className="section-pad" style={{ paddingTop: 64, paddingBottom: 64, borderTop: '1px solid var(--border-subtle)', borderBottom: '1px solid var(--border-subtle)' }}>
      <div data-reveal className="grid-4-stats" style={{ maxWidth: 1000, margin: '0 auto', gap: 24 }}>
        <StatItem value={99.98} decimals={2} suffix="%" label="平台 Uptime" active={active} />
        <StatItem value={42} suffix="ms" label="平均延遲" active={active} />
        <StatItem value={12} suffix="s" label="平均告警時間" active={active} />
        <StatItem value={150} suffix="+" label="採用中的團隊" active={active} />
      </div>
    </section>
  );
}
