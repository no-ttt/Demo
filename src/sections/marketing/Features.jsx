import React from 'react';
import { Card } from '../../components/core/Card';
import { Icon } from '../../components/core/Icon';

export function Features() {
  const items = [
    { icon: 'activity', title: '即時監控', desc: '每 10 秒巡檢一次服務健康狀態，延遲、錯誤率一目了然。' },
    { icon: 'bell-ring', title: '智慧警報', desc: '異常自動判斷嚴重程度，只在真正需要時通知值班團隊。' },
    { icon: 'bar-chart-3', title: '事件時間軸', desc: '完整記錄每次事件的發生、處理與復原過程，方便事後檢討。' },
    { icon: 'plug-zap', title: '一鍵整合', desc: '支援主流雲端服務商與告警管道，無需改動現有架構。' },
  ];
  return (
    <section id="features" className="section-pad" style={{ paddingTop: 80, paddingBottom: 80, maxWidth: 1200, margin: '0 auto' }}>
      <div data-reveal style={{ textAlign: 'center', marginBottom: 48 }}>
        <h2 className="section-heading" style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-2xl)', color: 'var(--fg-primary)', margin: 0, fontWeight: 600 }}>
          一個平台，掌握所有服務動態
        </h2>
      </div>
      <div data-reveal-group className="grid-4" style={{ gap: 20 }}>
        {items.map((it) => (
          <div data-reveal key={it.title}>
            <Card hover style={{ height: '100%' }}>
              <div style={{
                width: 40, height: 40, borderRadius: 'var(--radius-sm)', background: 'var(--accent-soft)',
                border: '1px solid var(--border-accent)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 16,
              }}><Icon name={it.icon} size={20} color="var(--cyan-400)" /></div>
              <h3 style={{ fontFamily: 'var(--font-body)', fontWeight: 600, fontSize: 'var(--text-base)', color: 'var(--fg-primary)', margin: '0 0 6px' }}>{it.title}</h3>
              <p style={{ fontSize: 'var(--text-sm)', color: 'var(--fg-muted)', lineHeight: 'var(--leading-normal)', margin: 0 }}>{it.desc}</p>
            </Card>
          </div>
        ))}
      </div>
    </section>
  );
}
