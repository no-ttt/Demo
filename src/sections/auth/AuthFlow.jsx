'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { AuthShell } from './AuthShell.jsx';
import { LoginForm } from './LoginForm.jsx';
import { SignupForm } from './SignupForm.jsx';
import { ForgotForm } from './ForgotForm.jsx';
import { SentScreen } from './SentScreen.jsx';
import { WelcomeScreen } from './WelcomeScreen.jsx';
import { useRevealAndIcons } from '../../hooks/useRevealAndIcons.js';
import { setLoggedIn, consumePendingIntent } from '../../lib/auth.js';

const ROUTES = {
  login: '/login',
  signup: '/signup',
  forgot: '/forgot-password',
  'reset-sent': '/reset-sent',
  verify: '/verify',
  welcome: '/welcome',
};

export function AuthFlow({ view }) {
  const router = useRouter();
  useRevealAndIcons();

  const goTo = (next) => {
    if (next === 'login' && view === 'welcome') {
      setLoggedIn(false);
      router.push('/');
      return;
    }
    router.push(ROUTES[next] || '/login');
  };

  /** Called once auth succeeds (login, SSO, or email verification). Redirects
   * straight into whatever the user originally tried to do (e.g. subscribe to
   * a plan) instead of always landing on the generic welcome dashboard. */
  const completeAuth = () => {
    setLoggedIn(true);
    const intent = consumePendingIntent();
    if (intent && intent.type === 'subscribe') {
      router.push('/subscribe?plan=' + encodeURIComponent(intent.plan));
      return;
    }
    router.push('/welcome');
  };

  const screens = {
    login: <LoginForm onGoTo={goTo} onComplete={completeAuth} />,
    signup: <SignupForm onGoTo={goTo} />,
    forgot: <ForgotForm onGoTo={goTo} />,
    'reset-sent': (
      <SentScreen
        icon="mail-check"
        title="請確認您的信箱"
        desc="我們已寄出密碼重設連結，請於 30 分鐘內完成設定。"
        primaryLabel="返回登入"
        onPrimary={() => goTo('login')}
        onResend={() => {}}
      />
    ),
    verify: (
      <SentScreen
        icon="shield-check"
        title="請驗證您的 Email"
        desc="點擊信件中的連結以啟用帳號，開始 14 天免費試用。"
        primaryLabel="完成驗證，繼續"
        onPrimary={completeAuth}
        onResend={() => {}}
      />
    ),
    welcome: <WelcomeScreen onGoTo={goTo} />,
  };

  return <AuthShell transitionKey={view}>{screens[view]}</AuthShell>;
}
