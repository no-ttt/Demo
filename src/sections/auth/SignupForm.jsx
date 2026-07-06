import React from 'react';
import { Input } from '../../components/forms/Input';
import { Checkbox } from '../../components/forms/Checkbox';
import { Icon } from '../../components/core/Icon';
import { MorphButton } from './MorphButton';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function SignupForm({ onGoTo }) {
  const [name, setName] = React.useState('');
  const [email, setEmail] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [agree, setAgree] = React.useState(false);
  const [nameError, setNameError] = React.useState('');
  const [emailError, setEmailError] = React.useState('');
  const [passwordError, setPasswordError] = React.useState('');
  const [agreeError, setAgreeError] = React.useState('');

  function validate() {
    let ok = true;

    if (name.trim().length < 2) {
      setNameError('請輸入姓名');
      ok = false;
    } else setNameError('');

    if (!EMAIL_RE.test(email)) {
      setEmailError('請輸入有效的 Email 格式');
      ok = false;
    } else setEmailError('');

    if (password.length < 8) {
      setPasswordError('密碼至少需要 8 個字元');
      ok = false;
    } else setPasswordError('');

    if (!agree) {
      setAgreeError('請先同意服務條款與隱私權政策');
      ok = false;
    } else setAgreeError('');

    return ok;
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      <div>
        <h1 style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 'var(--text-2xl)', color: 'var(--fg-primary)', margin: '0 0 6px' }}>建立帳號</h1>
        <p style={{ color: 'var(--fg-muted)', fontSize: 'var(--text-sm)', margin: 0 }}>14 天免費試用，不需信用卡</p>
      </div>

      <Input label="姓名" placeholder="王小明" value={name} onChange={setName} icon={<Icon name="user" size={16} />} error={nameError} />
      <Input label="公司 Email" placeholder="you@company.com" value={email} onChange={setEmail} icon={<Icon name="mail" size={16} />} error={emailError} />
      <Input label="密碼" type="password" placeholder="至少 8 個字元" value={password} onChange={setPassword} icon={<Icon name="lock" size={16} />} error={passwordError} />
      <div>
        <Checkbox label="我同意服務條款與隱私權政策" checked={agree} onChange={setAgree} />
        {agreeError && <span style={{ display: 'block', marginTop: 6, fontSize: 'var(--text-2xs)', color: 'var(--danger-500)' }}>{agreeError}</span>}
      </div>

      <MorphButton label="建立帳號" onValidate={validate} onComplete={() => onGoTo('verify')} />

      <p style={{ textAlign: 'center', fontSize: 'var(--text-xs)', color: 'var(--fg-muted)', margin: 0 }}>
        已經有帳號？ <a onClick={() => onGoTo('login')} style={{ color: 'var(--cyan-400)', cursor: 'pointer', textDecoration: 'none' }}>登入</a>
      </p>
    </div>
  );
}
