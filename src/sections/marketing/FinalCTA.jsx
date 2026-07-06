import React from 'react';
import { Button } from '../../components/core/Button';
import { Icon } from '../../components/core/Icon';

export function FinalCTA({ onSubscribe }) {
  return (
    <section className="final-cta" style={{
      position: 'relative', marginBottom: 80, paddingTop: 64, paddingBottom: 64, borderRadius: 'var(--radius-xl)',
      overflow: 'hidden', textAlign: 'center', border: '1px solid var(--border-accent)',
      background: 'radial-gradient(ellipse 600px 260px at 50% 0%, rgba(34,211,238,.16), transparent 70%), var(--bg-surface)',
      boxShadow: 'var(--shadow-glow-sm)',
    }}>
      <div data-reveal style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 18 }}>
        <h2 className="section-heading" style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-2xl)', color: 'var(--fg-primary)', margin: 0, fontWeight: 600 }}>
          準備好即時掌握系統了嗎？
        </h2>
        <p style={{ color: 'var(--fg-secondary)', fontSize: 'var(--text-md)', margin: 0, maxWidth: 480 }}>
          14 天免費試用，不需信用卡即可開始。
        </p>
        <Button variant="primary" size="lg" onClick={() => onSubscribe('Pro')} icon={<Icon name="zap" size={18} />}>立即訂閱</Button>
      </div>
    </section>
  );
}
