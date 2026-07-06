import React from 'react';
import { Button } from '../../components/core/Button';
import { Badge } from '../../components/feedback/Badge';
import { Card } from '../../components/core/Card';
import { Icon } from '../../components/core/Icon';

export function WelcomeScreen({ onGoTo }) {
  const services = [
    { name: 'API Gateway', latency: '38ms' },
    { name: 'Auth Service', latency: '21ms' },
    { name: 'Payments Worker', latency: '55ms' },
  ];
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      <div>
        <Badge tone="success">登入成功</Badge>
        <h1 style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 'var(--text-2xl)', color: 'var(--fg-primary)', margin: '10px 0 4px' }}>歡迎回來 👋</h1>
        <p style={{ color: 'var(--fg-muted)', fontSize: 'var(--text-sm)', margin: 0 }}>這是您的系統健康總覽</p>
      </div>
      <Card padding="md">
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 14 }}>
          <div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-lg)', color: 'var(--cyan-400)' }}>99.98%</div>
            <div style={{ fontSize: 'var(--text-2xs)', color: 'var(--fg-muted)' }}>Uptime</div>
          </div>
          <div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-lg)', color: 'var(--fg-primary)' }}>0</div>
            <div style={{ fontSize: 'var(--text-2xs)', color: 'var(--fg-muted)' }}>Active alerts</div>
          </div>
        </div>
        {services.map((s, i) => (
          <div key={s.name} style={{ display: 'flex', justifyContent: 'space-between', padding: '7px 0', borderTop: i > 0 ? '1px solid var(--border-subtle)' : 'none' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 'var(--text-xs)', color: 'var(--fg-secondary)' }}>
              <span style={{ width: 7, height: 7, borderRadius: '50%', background: 'var(--success-500)', boxShadow: '0 0 6px var(--success-500)' }} />
              {s.name}
            </div>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-2xs)', color: 'var(--fg-muted)' }}>{s.latency}</span>
          </div>
        ))}
      </Card>
      <Button variant="secondary" full icon={<Icon name="log-out" size={16} />} onClick={() => onGoTo('login')}>登出</Button>
    </div>
  );
}
