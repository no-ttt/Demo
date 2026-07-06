'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Input } from '../../components/forms/Input.jsx';
import { Button } from '../../components/core/Button.jsx';
import { Icon } from '../../components/core/Icon.jsx';
import { SentScreen } from '../auth/SentScreen.jsx';
import { useRevealAndIcons } from '../../hooks/useRevealAndIcons.js';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ContactPage() {
  const router = useRouter();
  const [name, setName] = React.useState('');
  const [company, setCompany] = React.useState('');
  const [email, setEmail] = React.useState('');
  const [message, setMessage] = React.useState('');
  const [nameError, setNameError] = React.useState('');
  const [emailError, setEmailError] = React.useState('');
  const [messageError, setMessageError] = React.useState('');
  const [sent, setSent] = React.useState(false);

  useRevealAndIcons([sent]);

  function handleSubmit(e) {
    e.preventDefault();
    let ok = true;

    if (name.trim().length < 2) {
      setNameError('請輸入姓名');
      ok = false;
    } else setNameError('');

    if (!EMAIL_RE.test(email)) {
      setEmailError('請輸入有效的 Email 格式');
      ok = false;
    } else setEmailError('');

    if (message.trim().length < 10) {
      setMessageError('請至少輸入 10 個字說明您的需求');
      ok = false;
    } else setMessageError('');

    if (!ok) return;
    setSent(true);
  }

  if (sent) {
    return (
      <section style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 32 }}>
        <div style={{ width: '100%', maxWidth: 380 }}>
          <SentScreen
            icon="check-circle"
            title="已收到您的需求"
            desc="業務團隊將於 1 個工作天內與您聯繫，討論 Enterprise 方案的細節。"
            primaryLabel="返回首頁"
            onPrimary={() => router.push('/')}
          />
        </div>
      </section>
    );
  }

  return (
    <section className="section-pad" style={{ minHeight: '100vh', paddingTop: 64, paddingBottom: 100, maxWidth: 560, margin: '0 auto' }}>
      <div data-reveal style={{ marginBottom: 32 }}>
        <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: 6, color: 'var(--fg-muted)', fontSize: 'var(--text-xs)', textDecoration: 'none', marginBottom: 20 }}>
          <Icon name="arrow-left" size={14} />返回首頁
        </Link>
        <h1 className="page-heading" style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 'var(--text-2xl)', color: 'var(--fg-primary)', margin: '0 0 8px' }}>
          聯絡業務團隊
        </h1>
        <p style={{ color: 'var(--fg-secondary)', margin: 0 }}>
          告訴我們您的需求，我們會協助您規劃合適的 Enterprise 方案。
        </p>
      </div>

      <form data-reveal onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
        <Input label="姓名" placeholder="王小明" value={name} onChange={setName} icon={<Icon name="user" size={16} />} error={nameError} />
        <Input label="公司名稱" placeholder="公司名稱（選填）" value={company} onChange={setCompany} icon={<Icon name="building-2" size={16} />} />
        <Input label="Email" placeholder="you@company.com" value={email} onChange={setEmail} icon={<Icon name="mail" size={16} />} error={emailError} />

        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          <label style={{ fontSize: 'var(--text-xs)', color: 'var(--fg-secondary)', fontWeight: 500 }}>需求說明</label>
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="請描述您的團隊規模、預期使用情境或客製需求…"
            rows={5}
            style={{
              background: 'var(--bg-inset)',
              border: `1px solid ${messageError ? 'var(--danger-500)' : 'var(--border-default)'}`,
              borderRadius: 'var(--radius-sm)',
              padding: '10px 12px',
              color: 'var(--fg-primary)',
              fontFamily: 'var(--font-body)',
              fontSize: 'var(--text-sm)',
              resize: 'vertical',
              outline: 'none',
            }}
          />
          {messageError && <span style={{ fontSize: 'var(--text-2xs)', color: 'var(--danger-500)' }}>{messageError}</span>}
        </div>

        <Button type="submit" variant="primary" size="lg" full icon={<Icon name="send" size={18} />}>送出需求</Button>
      </form>
    </section>
  );
}
