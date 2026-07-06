import React from 'react';

export function Footer() {
  return (
    <footer className="section-pad" style={{ borderTop: '1px solid var(--border-subtle)', paddingTop: 40, paddingBottom: 40, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 16 }}>
      <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, color: 'var(--fg-primary)' }}>Cirrus</div>
      <div style={{ display: 'flex', gap: 28, fontSize: 13, color: 'var(--fg-muted)' }}>
        <span>© 2026 Cirrus Inc.</span>
        <a href="#" style={{ color: 'inherit', textDecoration: 'none' }}>隱私權政策</a>
        <a href="#" style={{ color: 'inherit', textDecoration: 'none' }}>服務條款</a>
      </div>
    </footer>
  );
}
