import React from 'react';
import { Icon } from '../../components/core/Icon';
import { Badge } from '../../components/feedback/Badge';

export function HowItWorks() {
  const steps = [
    { icon: 'plug-zap', title: '連接服務', desc: '貼上一段輕量 agent 或串接現有雲端帳號，5 分鐘完成安裝。' },
    { icon: 'sliders-horizontal', title: '設定告警規則', desc: '依延遲、錯誤率、資源用量設定門檻，交由系統自動判斷嚴重程度。' },
    { icon: 'activity', title: '即時掌握狀態', desc: '在儀表板與告警通知中，隨時看到系統健康與事件全貌。' },
  ];
  return (
    <section className="section-pad" style={{ paddingTop: 80, paddingBottom: 80, maxWidth: 1000, margin: '0 auto' }}>
      <div data-reveal style={{ textAlign: 'center', marginBottom: 48 }}>
        <h2 className="section-heading" style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-2xl)', color: 'var(--fg-primary)', margin: 0, fontWeight: 600 }}>三步驟開始監控</h2>
      </div>
      <div data-reveal-group style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
        {steps.map((s, i) => (
          <div data-reveal key={s.title} style={{ display: 'flex', gap: 24, alignItems: 'flex-start', padding: '24px 0', borderTop: i > 0 ? '1px solid var(--border-subtle)' : 'none' }}>
            <div style={{
              width: 44, height: 44, flexShrink: 0, borderRadius: 'var(--radius-md)',
              background: 'var(--accent-soft)', border: '1px solid var(--border-accent)',
              display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--cyan-400)',
              fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', position: 'relative',
            }}>
              <Icon name={s.icon} size={20} />
            </div>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 4 }}>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-2xs)', color: 'var(--fg-muted)' }}>0{i + 1}</span>
                <h3 style={{ margin: 0, fontFamily: 'var(--font-body)', fontWeight: 600, fontSize: 'var(--text-base)', color: 'var(--fg-primary)' }}>{s.title}</h3>
              </div>
              <p style={{ margin: 0, fontSize: 'var(--text-sm)', color: 'var(--fg-muted)', lineHeight: 'var(--leading-normal)' }}>{s.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
