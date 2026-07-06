import React from 'react';
import { Icon } from '../../components/core/Icon';

function FAQItem({ q, a, open, onToggle }) {
  return (
    <div style={{ borderBottom: '1px solid var(--border-subtle)' }}>
      <button
        onClick={onToggle}
        style={{
          width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          gap: 16, padding: '22px 4px', background: 'none', border: 'none', cursor: 'pointer',
          font: 'inherit', textAlign: 'left', color: 'var(--fg-primary)',
        }}
      >
        <span style={{ fontSize: 'var(--text-md)', fontWeight: 600 }}>{q}</span>
        <span style={{
          flexShrink: 0, display: 'flex', width: 24, height: 24, alignItems: 'center', justifyContent: 'center',
          transform: open ? 'rotate(45deg)' : 'none', transition: 'transform var(--duration-base) var(--ease-out)',
          color: 'var(--cyan-400)',
        }}><Icon name="plus" size={18} /></span>
      </button>
      <div style={{
        display: 'grid', gridTemplateRows: open ? '1fr' : '0fr',
        transition: 'grid-template-rows var(--duration-reveal) var(--ease-out)',
      }}>
        <div style={{ overflow: 'hidden' }}>
          <p style={{ margin: '0 0 22px', color: 'var(--fg-secondary)', fontSize: 'var(--text-sm)', lineHeight: 'var(--leading-relaxed)', maxWidth: 640 }}>{a}</p>
        </div>
      </div>
    </div>
  );
}

export function FAQ() {
  const [openIdx, setOpenIdx] = React.useState(0);
  const items = [
    { q: '免費試用需要信用卡嗎？', a: '不需要。14 天免費試用期間完整開放所有 Pro 方案功能，到期前我們會提醒您，您可以隨時取消，不會自動扣款。' },
    { q: '可以隨時更換或取消方案嗎？', a: '可以。您可以在帳務設定中隨時升級、降級或取消訂閱，變更會立即生效，並依比例計算費用。' },
    { q: '支援哪些付款與電子發票格式？', a: '支援信用卡與企業轉帳付款，並自動開立符合財政部規範的電子發票，可設定手機條碼、自然人憑證或統編載具。' },
    { q: 'Cirrus 如何確保系統與資料安全？', a: '我們採用端對端加密、每日自動備份，並提供 SSO 單一登入與完整的操作稽核紀錄，滿足企業資安與合規需求。' },
    { q: '需要協助導入或客製化嗎？', a: 'Enterprise 方案提供專屬客戶經理與導入諮詢，協助串接現有雲端服務商與告警管道，並支援自訂發票規則。' },
  ];
  return (
    <section id="faq" className="section-pad" style={{ paddingTop: 80, paddingBottom: 80, maxWidth: 800, margin: '0 auto' }}>
      <h2 data-reveal className="section-heading" style={{
        fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 'var(--text-2xl)',
        color: 'var(--fg-primary)', textAlign: 'center', margin: '0 0 40px',
      }}>常見問題</h2>
      <div data-reveal>
        {items.map((it, i) => (
          <FAQItem key={it.q} q={it.q} a={it.a} open={openIdx === i} onToggle={() => setOpenIdx(openIdx === i ? -1 : i)} />
        ))}
      </div>
    </section>
  );
}
