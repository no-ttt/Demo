import React from 'react';
import { useRouter } from 'next/navigation';
import { Card } from '../../components/core/Card';
import { Badge } from '../../components/feedback/Badge';
import { Button } from '../../components/core/Button';
import { Tabs } from '../../components/navigation/Tabs';
import { Icon } from '../../components/core/Icon';

export function Pricing({ onSubscribe }) {
  const router = useRouter();
  const [cycle, setCycle] = React.useState('annual');
  const [selected, setSelected] = React.useState('Pro');
  const plans = [
    { name: 'Starter', price: cycle === 'annual' ? 'NT$790' : 'NT$990', desc: '適合剛起步的團隊', features: ['1 個訂閱方案', '基本電子發票', 'Email 支援'], tone: 'secondary' },
    { name: 'Pro', price: cycle === 'annual' ? 'NT$2,390' : 'NT$2,990', desc: '成長中團隊的首選', features: ['無限訂閱方案', '自動電子發票 + 載具', 'MRR 儀表板', '優先支援'], tone: 'primary', recommended: true },
    { name: 'Enterprise', price: '客製報價', desc: '大型企業與客製需求', features: ['專屬客戶經理', 'SLA 保證', '自訂發票規則', 'SSO / 稽核紀錄'], tone: 'secondary' },
  ];
  return (
    <section id="pricing" className="section-pad" style={{ paddingTop: 80, paddingBottom: 80, maxWidth: 1200, margin: '0 auto' }}>
      <div data-reveal style={{ textAlign: 'center', marginBottom: 32, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 20 }}>
        <h2 className="section-heading" style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-2xl)', color: 'var(--fg-primary)', margin: 0, fontWeight: 600 }}>簡單透明的方案</h2>
        <Tabs defaultValue="annual" onChange={setCycle} tabs={[
          { value: 'monthly', label: '月繳' },
          { value: 'annual', label: '年繳 · 省 20%' },
        ]} />
      </div>
      <div data-reveal-group className="grid-3" style={{ gap: 20 }}>
        {plans.map((p) => {
          const isSelected = selected === p.name;
          return (
            <div data-reveal key={p.name}>
              <Card
                hover padding="lg" selected={isSelected}
                onClick={() => setSelected(p.name)}
                style={{ height: '100%', display: 'flex', flexDirection: 'column', cursor: 'pointer' }}
              >
                <div style={{ display: 'flex', gap: 8, minHeight: 22 }}>
                  {p.recommended && <Badge tone="accent">最受歡迎</Badge>}
                  {isSelected && <Badge tone="success">已選擇</Badge>}
                </div>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-lg)', color: 'var(--fg-primary)', margin: '12px 0 4px' }}>{p.name}</h3>
                <p style={{ fontSize: 'var(--text-xs)', color: 'var(--fg-muted)', margin: '0 0 16px' }}>{p.desc}</p>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-2xl)', color: 'var(--fg-primary)', marginBottom: 20 }}>
                  {p.price}{p.price.startsWith('NT') && <span style={{ fontSize: 'var(--text-xs)', color: 'var(--fg-muted)' }}>/mo</span>}
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 24, flex: 1 }}>
                  {p.features.map((f) => (
                    <div key={f} style={{ display: 'flex', gap: 8, alignItems: 'center', fontSize: 'var(--text-sm)', color: 'var(--fg-secondary)' }}>
                      <Icon name="check" size={15} color="var(--cyan-400)" />{f}
                    </div>
                  ))}
                </div>
                <Button
                  variant={isSelected ? 'primary' : 'secondary'} full
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelected(p.name);
                    if (p.name === 'Enterprise') router.push('/contact');
                    else onSubscribe(p.name);
                  }}
                >
                  {p.name === 'Enterprise' ? '聯絡業務' : '立即訂閱'}
                </Button>
              </Card>
            </div>
          );
        })}
      </div>
    </section>
  );
}
