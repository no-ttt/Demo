import React from 'react';
import Link from 'next/link';
import { Button } from '../../components/core/Button';
import { AccountMenu } from './AccountMenu.jsx';

export function Nav({ onLogin, onSignup, loggedIn = false, subscription = null, onSubscribe, onLogout }) {
  return (
    <div className="nav-pad" style={{
      position: 'sticky', top: 0, zIndex: 40,
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      paddingTop: 18, paddingBottom: 18, background: 'rgba(5,7,12,0.72)', backdropFilter: 'blur(12px)',
      borderBottom: '1px solid var(--border-subtle)',
    }}>
      <Link href="/" style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 20, color: 'var(--fg-primary)', letterSpacing: 'var(--tracking-tight)', textDecoration: 'none' }}>Cirrus</Link>
      <div className="nav-links" style={{ gap: 32, fontSize: 14, color: 'var(--fg-secondary)' }}>
        <a href="#features" style={{ color: 'inherit', textDecoration: 'none' }}>功能</a>
        <a href="#pricing" style={{ color: 'inherit', textDecoration: 'none' }}>方案</a>
        <a href="#faq" style={{ color: 'inherit', textDecoration: 'none' }}>常見問題</a>
      </div>
      <div style={{ display: 'flex', gap: 10 }}>
        {loggedIn ? (
          <AccountMenu subscription={subscription} onSubscribe={onSubscribe} onLogout={onLogout} />
        ) : (
          <React.Fragment>
            <Button variant="ghost" size="sm" onClick={onLogin}>登入</Button>
            <Button variant="primary" size="sm" onClick={onSignup}>免費試用</Button>
          </React.Fragment>
        )}
      </div>
    </div>
  );
}
