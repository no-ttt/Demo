import React from 'react';
import { Input } from '../../components/forms/Input';
import { Icon } from '../../components/core/Icon';
import { MorphButton } from './MorphButton';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ForgotForm({ onGoTo }) {
  const [email, setEmail] = React.useState('');
  const [emailError, setEmailError] = React.useState('');

  function validate() {
    if (!EMAIL_RE.test(email)) {
      setEmailError('請輸入有效的 Email 格式');
      return false;
    }
    setEmailError('');
    return true;
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      <div>
        <button onClick={() => onGoTo('login')} style={{
          display: 'flex', alignItems: 'center', gap: 6, border: 'none', background: 'none',
          color: 'var(--fg-muted)', fontSize: 'var(--text-xs)', cursor: 'pointer', padding: 0, marginBottom: 14,
        }}><Icon name="arrow-left" size={14} />返回登入</button>
        <h1 style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 'var(--text-2xl)', color: 'var(--fg-primary)', margin: '0 0 6px' }}>忘記密碼</h1>
        <p style={{ color: 'var(--fg-muted)', fontSize: 'var(--text-sm)', margin: 0 }}>輸入您的 Email，我們會寄送重設密碼連結</p>
      </div>

      <Input label="Email" placeholder="you@company.com" value={email} onChange={setEmail} icon={<Icon name="mail" size={16} />} error={emailError} />

      <MorphButton label="寄送重設連結" onValidate={validate} onComplete={() => onGoTo('reset-sent')} />
    </div>
  );
}
