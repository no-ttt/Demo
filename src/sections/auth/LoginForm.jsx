import React from 'react';
import { Input } from '../../components/forms/Input';
import { Checkbox } from '../../components/forms/Checkbox';
import { Button } from '../../components/core/Button';
import { Icon } from '../../components/core/Icon';
import { MorphButton } from './MorphButton';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function LoginForm({ onGoTo, onComplete }) {
  const [email, setEmail] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [remember, setRemember] = React.useState(true);
  const [emailError, setEmailError] = React.useState('');
  const [passwordError, setPasswordError] = React.useState('');

  function validate() {
    let ok = true;
    if (!EMAIL_RE.test(email)) {
      setEmailError('請輸入有效的 Email 格式');
      ok = false;
    } else setEmailError('');

    if (password.length < 8) {
      setPasswordError('密碼至少需要 8 個字元');
      ok = false;
    } else setPasswordError('');

    return ok;
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      <div>
        <h1 style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 'var(--text-2xl)', color: 'var(--fg-primary)', margin: '0 0 6px' }}>歡迎回來</h1>
        <p style={{ color: 'var(--fg-muted)', fontSize: 'var(--text-sm)', margin: 0 }}>登入以繼續使用 Cirrus 監控儀表板</p>
      </div>

      <Input label="Email" placeholder="you@company.com" value={email} onChange={setEmail} icon={<Icon name="mail" size={16} />} error={emailError} />
      <div>
        <Input label="密碼" type="password" placeholder="••••••••" value={password} onChange={setPassword} icon={<Icon name="lock" size={16} />} error={passwordError} />
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 10 }}>
          <Checkbox label="記住我" checked={remember} onChange={setRemember} />
          <a onClick={() => onGoTo('forgot')} style={{ fontSize: 'var(--text-xs)', color: 'var(--cyan-400)', cursor: 'pointer', textDecoration: 'none' }}>忘記密碼？</a>
        </div>
      </div>

      <MorphButton label="登入" onValidate={validate} onComplete={onComplete} />

      <div style={{ display: 'flex', alignItems: 'center', gap: 10, color: 'var(--fg-muted)', fontSize: 'var(--text-2xs)' }}>
        <div style={{ flex: 1, height: 1, background: 'var(--border-subtle)' }} /> 或 <div style={{ flex: 1, height: 1, background: 'var(--border-subtle)' }} />
      </div>

      <Button variant="secondary" full icon={<Icon name="building-2" size={16} />} onClick={onComplete}>使用企業 SSO 登入</Button>

      <p style={{ textAlign: 'center', fontSize: 'var(--text-xs)', color: 'var(--fg-muted)', margin: 0 }}>
        還沒有帳號？ <a onClick={() => onGoTo('signup')} style={{ color: 'var(--cyan-400)', cursor: 'pointer', textDecoration: 'none' }}>建立帳號</a>
      </p>
    </div>
  );
}
