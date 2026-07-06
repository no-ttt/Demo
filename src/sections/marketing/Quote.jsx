import React from 'react';
import { Icon } from '../../components/core/Icon';

export function Quote() {
  return (
    <section className="section-pad" style={{ paddingTop: 80, paddingBottom: 80 }}>
      <div data-reveal style={{
        maxWidth: 760, margin: '0 auto', textAlign: 'center', display: 'flex',
        flexDirection: 'column', alignItems: 'center', gap: 20,
      }}>
        <Icon name="quote" size={28} color="var(--cyan-400)" />
        <p style={{
          fontFamily: 'var(--font-display)', fontWeight: 500, fontSize: 'var(--text-xl)',
          lineHeight: 'var(--leading-snug)', color: 'var(--fg-primary)', margin: 0,
        }}>
          「導入後，值班同仁不再需要盯著十幾個分散的監控畫面，告警數量下降了七成。」
        </p>
        <div style={{ fontSize: 'var(--text-sm)', color: 'var(--fg-muted)' }}>王工程師 · SRE Lead（示意內容）</div>
      </div>
    </section>
  );
}
