'use client';

import React from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Card } from '../../components/core/Card.jsx';
import { Badge } from '../../components/feedback/Badge.jsx';
import { Button } from '../../components/core/Button.jsx';
import { Icon } from '../../components/core/Icon.jsx';
import { Tabs } from '../../components/navigation/Tabs.jsx';
import { CheckoutModal } from '../checkout/CheckoutModal.jsx';
import { useRevealAndIcons } from '../../hooks/useRevealAndIcons.js';
import { isLoggedIn, getSubscription, setSubscription } from '../../lib/auth.js';

const PLAN_DEFS = {
  Starter: { name: 'Starter', priceMonthly: 'NT$990', priceAnnual: 'NT$790', desc: '適合剛起步的團隊', features: ['1 個訂閱方案', '基本電子發票', 'Email 支援'] },
  Pro: { name: 'Pro', priceMonthly: 'NT$2,990', priceAnnual: 'NT$2,390', desc: '成長中團隊的首選', features: ['無限訂閱方案', '自動電子發票 + 載具', 'MRR 儀表板', '優先支援'], recommended: true },
};

export function SubscribePage() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [ready, setReady] = React.useState(false);
  const [cycle, setCycle] = React.useState('annual');
  const [selected, setSelected] = React.useState('Pro');
  const [checkoutOpen, setCheckoutOpen] = React.useState(false);
  const [currentSubscription, setCurrentSubscription] = React.useState(null);
  const [changingPlan, setChangingPlan] = React.useState(false);

  React.useEffect(() => {
    if (!isLoggedIn()) {
      router.replace('/login');
      return;
    }
    const existing = getSubscription();
    setCurrentSubscription(existing);

    const planParam = searchParams.get('plan');
    if (planParam && PLAN_DEFS[planParam]) setSelected(planParam);
    else if (existing && PLAN_DEFS[existing.plan]) setSelected(existing.plan);
    setReady(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Only wires up the [data-reveal] IntersectionObserver once the real
  // content (not the `ready` gate's `null`) is actually in the DOM.
  useRevealAndIcons([ready, currentSubscription, changingPlan]);

  if (!ready) return null;

  const plans = Object.values(PLAN_DEFS);
  const activePlan = PLAN_DEFS[selected];
  const price = cycle === 'annual' ? activePlan.priceAnnual : activePlan.priceMonthly;

  function handleCheckoutSuccess() {
    // Only persists the subscription here — switching to the "already
    // subscribed" view happens once the modal closes (see onCheckoutDone),
    // so the user still gets to see the success/invoice screen first.
    const record = { plan: activePlan.name, cycle, subscribedAt: new Date().toISOString() };
    setSubscription(record);
  }

  function handleCheckoutDone() {
    setCurrentSubscription(getSubscription());
    setChangingPlan(false);
    setCheckoutOpen(false);
  }

  // Already subscribed and not actively changing plan: show the current
  // subscription instead of the picker, so the user isn't asked to pay again.
  if (currentSubscription && !changingPlan) {
    const subscribedPlan = PLAN_DEFS[currentSubscription.plan] || activePlan;
    const subscribedPrice = currentSubscription.cycle === 'annual' ? subscribedPlan.priceAnnual : subscribedPlan.priceMonthly;
    return (
      <section className="section-pad" style={{ minHeight: '100vh', paddingTop: 64, paddingBottom: 100, maxWidth: 560, margin: '0 auto' }}>
        <div data-reveal style={{ textAlign: 'center', marginBottom: 32, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 20 }}>
          <Badge tone="success">訂閱中</Badge>
          <h1 className="page-heading" style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-2xl)', color: 'var(--fg-primary)', margin: 0, fontWeight: 600 }}>
            您已訂閱 {subscribedPlan.name} 方案
          </h1>
          <p style={{ color: 'var(--fg-secondary)', margin: 0 }}>隨時可以升級、降級或取消訂閱</p>
        </div>

        <Card padding="lg" style={{ marginBottom: 20 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16 }}>
            <div>
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-lg)', color: 'var(--fg-primary)', margin: '0 0 4px' }}>{subscribedPlan.name}</h3>
              <p style={{ fontSize: 'var(--text-xs)', color: 'var(--fg-muted)', margin: 0 }}>
                {currentSubscription.cycle === 'annual' ? '年繳' : '月繳'} · 可隨時取消
              </p>
            </div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xl)', color: 'var(--cyan-400)' }}>
              {subscribedPrice}<span style={{ fontSize: 'var(--text-xs)', color: 'var(--fg-muted)' }}>/mo</span>
            </div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {subscribedPlan.features.map((f) => (
              <div key={f} style={{ display: 'flex', gap: 8, alignItems: 'center', fontSize: 'var(--text-sm)', color: 'var(--fg-secondary)' }}>
                <Icon name="check" size={15} color="var(--cyan-400)" />{f}
              </div>
            ))}
          </div>
        </Card>

        <div style={{ display: 'flex', gap: 12, justifyContent: 'center' }}>
          <Button variant="secondary" onClick={() => router.push('/')}>返回首頁</Button>
          <Button
            variant="primary"
            onClick={() => {
              const otherPlan = plans.find((p) => p.name !== currentSubscription.plan);
              if (otherPlan) setSelected(otherPlan.name);
              setChangingPlan(true);
            }}
            icon={<Icon name="refresh-cw" size={16} />}
          >
            變更方案
          </Button>
        </div>
      </section>
    );
  }

  return (
    <section className="section-pad" style={{ minHeight: '100vh', paddingTop: 64, paddingBottom: 100, maxWidth: 1000, margin: '0 auto' }}>
      <div data-reveal style={{ textAlign: 'center', marginBottom: 40, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 20 }}>
        <Badge tone="success">已登入</Badge>
        <h1 className="page-heading" style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-2xl)', color: 'var(--fg-primary)', margin: 0, fontWeight: 600 }}>
          {currentSubscription ? '變更您的訂閱方案' : '選擇您的訂閱方案'}
        </h1>
        <p style={{ color: 'var(--fg-secondary)', margin: 0 }}>隨時可以升級或取消，14 天內不滿意全額退款</p>
        <Tabs defaultValue={cycle} onChange={setCycle} tabs={[
          { value: 'monthly', label: '月繳' },
          { value: 'annual', label: '年繳 · 省 20%' },
        ]} />
      </div>

      <div data-reveal-group className="grid-2" style={{ gap: 20, marginBottom: 32 }}>
        {plans.map((p) => {
          const isSelected = selected === p.name;
          const isCurrentPlan = changingPlan && currentSubscription && currentSubscription.plan === p.name;
          const planPrice = cycle === 'annual' ? p.priceAnnual : p.priceMonthly;
          return (
            <div data-reveal key={p.name}>
              <Card
                hover={!isCurrentPlan} padding="lg" selected={isSelected}
                onClick={() => !isCurrentPlan && setSelected(p.name)}
                style={{
                  height: '100%', display: 'flex', flexDirection: 'column',
                  cursor: isCurrentPlan ? 'not-allowed' : 'pointer',
                  opacity: isCurrentPlan ? 0.55 : 1,
                }}
              >
                <div style={{ display: 'flex', gap: 8, minHeight: 22 }}>
                  {isCurrentPlan && <Badge tone="neutral">目前方案</Badge>}
                  {!isCurrentPlan && p.recommended && <Badge tone="accent">最受歡迎</Badge>}
                  {!isCurrentPlan && isSelected && <Badge tone="success">已選擇</Badge>}
                </div>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-lg)', color: 'var(--fg-primary)', margin: '12px 0 4px' }}>{p.name}</h3>
                <p style={{ fontSize: 'var(--text-xs)', color: 'var(--fg-muted)', margin: '0 0 16px' }}>{p.desc}</p>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-2xl)', color: 'var(--fg-primary)', marginBottom: 20 }}>
                  {planPrice}<span style={{ fontSize: 'var(--text-xs)', color: 'var(--fg-muted)' }}>/mo</span>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10, flex: 1 }}>
                  {p.features.map((f) => (
                    <div key={f} style={{ display: 'flex', gap: 8, alignItems: 'center', fontSize: 'var(--text-sm)', color: 'var(--fg-secondary)' }}>
                      <Icon name="check" size={15} color="var(--cyan-400)" />{f}
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          );
        })}
      </div>

      <div data-reveal style={{ display: 'flex', gap: 12, justifyContent: 'center' }}>
        {changingPlan && (
          <Button variant="secondary" size="lg" onClick={() => setChangingPlan(false)}>取消</Button>
        )}
        <Button variant="primary" size="lg" onClick={() => setCheckoutOpen(true)} icon={<Icon name="zap" size={18} />}>
          訂閱 {activePlan.name} 方案 · {price}/mo
        </Button>
      </div>

      <CheckoutModal
        open={checkoutOpen}
        onClose={() => setCheckoutOpen(false)}
        onDone={handleCheckoutDone}
        onSuccess={handleCheckoutSuccess}
        plan={{ name: activePlan.name, price, cycle: '/mo' }}
      />
    </section>
  );
}
