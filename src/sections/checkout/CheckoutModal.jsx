import React from 'react';
import { Dialog } from '../../components/overlay/Dialog';
import { Input } from '../../components/forms/Input';
import { Select } from '../../components/forms/Select';
import { Button } from '../../components/core/Button';
import { Icon } from '../../components/core/Icon';
import { Badge } from '../../components/feedback/Badge';

export function CheckoutModal({ open, onClose, onDone, onSuccess, plan = { name: 'Pro', price: 'NT$2,990', cycle: '/mo' } }) {
  const [stage, setStage] = React.useState('form'); // form | loading | success
  const [loadingStep, setLoadingStep] = React.useState(0);
  const [card, setCard] = React.useState('');
  const [expiry, setExpiry] = React.useState('');
  const [cvc, setCvc] = React.useState('');
  const [carrier, setCarrier] = React.useState('mobile');
  const [taxId, setTaxId] = React.useState('');
  const [mobileBarcode, setMobileBarcode] = React.useState('');
  const [citizenCert, setCitizenCert] = React.useState('');
  const [cardError, setCardError] = React.useState('');
  const [expiryError, setExpiryError] = React.useState('');
  const [cvcError, setCvcError] = React.useState('');
  const [taxError, setTaxError] = React.useState('');
  const [mobileBarcodeError, setMobileBarcodeError] = React.useState('');
  const [citizenCertError, setCitizenCertError] = React.useState('');
  const invoiceNo = React.useRef('EZ' + Math.floor(10000000 + Math.random() * 89999999));
  const loadingSteps = ['驗證卡片資訊', '連接綠界電子發票系統', '建立訂閱並開立發票'];

  React.useEffect(() => {
    if (open) {
      setStage('form');
      setCardError(''); setExpiryError(''); setCvcError('');
      setTaxError(''); setMobileBarcodeError(''); setCitizenCertError('');
      setLoadingStep(0);
    }
  }, [open]);

  React.useEffect(() => {
    window.lucide && window.lucide.createIcons();
  });

  function formatCard(v) {
    const digits = v.replace(/\D/g, '').slice(0, 16);
    return digits.replace(/(.{4})/g, '$1 ').trim();
  }

  function formatExpiry(v) {
    const digits = v.replace(/\D/g, '').slice(0, 4);
    if (digits.length <= 2) return digits;
    return digits.slice(0, 2) + ' / ' + digits.slice(2);
  }

  function handleSubmit() {
    const digits = card.replace(/\D/g, '');
    let ok = true;
    if (digits.length !== 16) {
      setCardError('卡號需為 16 碼，目前輸入 ' + digits.length + ' 碼');
      ok = false;
    } else setCardError('');

    const expiryMatch = expiry.match(/^(\d{2}) \/ (\d{2})$/);
    if (!expiryMatch) {
      setExpiryError('請輸入完整的到期日 MM / YY');
      ok = false;
    } else {
      const month = parseInt(expiryMatch[1], 10);
      const year = 2000 + parseInt(expiryMatch[2], 10);
      const now = new Date();
      const currentYear = now.getFullYear();
      const currentMonth = now.getMonth() + 1;
      if (month < 1 || month > 12) {
        setExpiryError('月份需介於 01–12');
        ok = false;
      } else if (year < currentYear || (year === currentYear && month < currentMonth)) {
        setExpiryError('這張卡已過期');
        ok = false;
      } else if (year > currentYear + 10) {
        setExpiryError('到期年份不合理，請確認卡片資訊');
        ok = false;
      } else setExpiryError('');
    }

    if (!/^\d{3}$/.test(cvc)) {
      setCvcError('CVC 需為 3 碼數字');
      ok = false;
    } else setCvcError('');

    if (carrier === 'company' && !/^\d{8}$/.test(taxId)) {
      setTaxError('統一編號需為 8 碼數字');
      ok = false;
    } else setTaxError('');

    if (carrier === 'mobile' && !/^\/[0-9A-Z.+-]{7}$/.test(mobileBarcode)) {
      setMobileBarcodeError('手機條碼格式錯誤，需為 / 開頭 + 7 碼');
      ok = false;
    } else setMobileBarcodeError('');

    if (carrier === 'citizen' && !/^[A-Z]{2}\d{14}$/.test(citizenCert)) {
      setCitizenCertError('自然人憑證需為 2 碼英文字母 + 14 碼數字');
      ok = false;
    } else setCitizenCertError('');

    if (!ok) return;
    setStage('loading');
    setLoadingStep(0);
    setTimeout(() => setLoadingStep(1), 700);
    setTimeout(() => setLoadingStep(2), 1400);
    setTimeout(() => { setStage('success'); onSuccess && onSuccess(); }, 2200);
  }

  if (!open) return null;

  return React.createElement(Dialog, { open, onClose, title: stage === 'form' ? '確認訂閱方案' : undefined, width: stage === 'form' ? 460 : 380 },
    stage === 'form' && React.createElement('div', { style: { display: 'flex', flexDirection: 'column', gap: 16 } },
      React.createElement('div', {
        style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'var(--bg-inset)', borderRadius: 'var(--radius-sm)', padding: '12px 14px' },
      },
        React.createElement('div', null,
          React.createElement('div', { style: { color: 'var(--fg-primary)', fontFamily: 'var(--font-display)', fontWeight: 600 } }, plan.name + ' 方案'),
          React.createElement('div', { style: { color: 'var(--fg-muted)', fontSize: 'var(--text-xs)' } }, '訂閱制 · 可隨時取消')
        ),
        React.createElement('div', { style: { color: 'var(--cyan-400)', fontFamily: 'var(--font-mono)', fontSize: 'var(--text-md)' } }, plan.price + plan.cycle)
      ),
      React.createElement(Input, {
        label: '卡號 Card number', mono: true, placeholder: '4242 4242 4242 4242',
        value: card, onChange: (v) => setCard(formatCard(v)), error: cardError,
        icon: React.createElement(Icon, { name: 'credit-card', size: 16 }),
      }),
      React.createElement('div', { style: { display: 'flex', gap: 12 } },
        React.createElement(Input, { label: '到期日 MM / YY', mono: true, placeholder: '12 / 28', value: expiry, onChange: (v) => setExpiry(formatExpiry(v)), error: expiryError }),
        React.createElement(Input, { label: 'CVC', mono: true, placeholder: '123', value: cvc, onChange: (v) => setCvc(v.replace(/\D/g, '').slice(0, 3)), error: cvcError })
      ),
      React.createElement(Select, {
        label: '電子發票載具', value: carrier, onChange: setCarrier,
        options: [
          { value: 'mobile', label: '手機條碼載具' },
          { value: 'citizen', label: '自然人憑證' },
          { value: 'company', label: '公司戶（需統一編號）' },
          { value: 'donate', label: '捐贈發票' },
        ],
      }),
      carrier === 'mobile' && React.createElement(Input, {
        label: '手機條碼載具', mono: true, placeholder: '/ABC1234', value: mobileBarcode,
        onChange: (v) => setMobileBarcode(('/' + v.replace(/^\/+/, '').toUpperCase()).slice(0, 8)),
        error: mobileBarcodeError,
      }),
      carrier === 'citizen' && React.createElement(Input, {
        label: '自然人憑證號碼', mono: true, placeholder: 'AB12345678901234', value: citizenCert,
        onChange: (v) => setCitizenCert(v.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 16)),
        error: citizenCertError,
      }),
      carrier === 'company' && React.createElement(Input, {
        label: '統一編號', mono: true, placeholder: '12345678', value: taxId,
        onChange: (v) => setTaxId(v.replace(/\D/g, '').slice(0, 8)), error: taxError,
      }),
      React.createElement(Button, { variant: 'primary', full: true, size: 'lg', onClick: handleSubmit, icon: React.createElement(Icon, { name: 'shield-check', size: 18 }) }, '確認付款'),
      React.createElement('p', { style: { fontSize: 'var(--text-2xs)', color: 'var(--fg-muted)', textAlign: 'center', margin: 0 } }, '模擬付款畫面，不會實際扣款')
    ),

    stage === 'loading' && React.createElement('div', {
      style: { display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 22, padding: '36px 0 16px' },
    },
      React.createElement('div', {
        style: {
          width: 56, height: 56, borderRadius: '50%',
          background: 'conic-gradient(var(--accent-default), var(--accent-default) 15%, transparent 75%)',
          WebkitMask: 'radial-gradient(farthest-side, transparent calc(100% - 4px), #000 calc(100% - 4px))',
          mask: 'radial-gradient(farthest-side, transparent calc(100% - 4px), #000 calc(100% - 4px))',
          animation: 'nexora-spin 0.9s linear infinite',
          filter: 'drop-shadow(0 0 8px var(--accent-glow))',
        },
      }),
      React.createElement('div', { style: { display: 'flex', flexDirection: 'column', gap: 10, width: '100%' } },
        loadingSteps.map((label, i) => React.createElement('div', {
          key: label,
          style: {
            display: 'flex', alignItems: 'center', gap: 10, fontSize: 'var(--text-sm)',
            color: i < loadingStep ? 'var(--fg-muted)' : i === loadingStep ? 'var(--fg-primary)' : 'var(--fg-muted)',
            opacity: i <= loadingStep ? 1 : 0.35,
            transition: `opacity var(--duration-base) var(--ease-out), color var(--duration-base) var(--ease-out)`,
          },
        },
          i < loadingStep
            ? React.createElement(Icon, { name: 'check', size: 15, color: 'var(--success-500)' })
            : i === loadingStep
              ? React.createElement('span', {
                  style: {
                    width: 15, height: 15, borderRadius: '50%', flexShrink: 0,
                    border: '2px solid var(--border-default)', borderTopColor: 'var(--accent-default)',
                    animation: 'nexora-spin 0.7s linear infinite',
                  },
                })
              : React.createElement('span', { style: { width: 15, height: 15, flexShrink: 0 } }),
          label
        ))
      )
    ),

    stage === 'success' && React.createElement('div', {
      style: { display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14, padding: '12px 0 4px', textAlign: 'center' },
    },
      React.createElement('div', {
        style: {
          width: 56, height: 56, borderRadius: '50%', background: 'var(--success-soft)',
          border: '1px solid rgba(52,211,153,.4)', display: 'flex', alignItems: 'center', justifyContent: 'center',
        },
      }, React.createElement(Icon, { name: 'check-circle', size: 30, color: 'var(--success-500)' })),
      React.createElement('h3', { style: { margin: 0, color: 'var(--fg-primary)', fontFamily: 'var(--font-display)', fontSize: 'var(--text-lg)' } }, '付款成功！'),
      React.createElement('p', { style: { margin: 0, color: 'var(--fg-secondary)', fontSize: 'var(--text-sm)' } }, '已自動開立綠界電子發票'),
      React.createElement('div', {
        style: { background: 'var(--bg-inset)', borderRadius: 'var(--radius-sm)', padding: '10px 16px', fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', color: 'var(--cyan-400)' },
      }, '發票號碼 ' + invoiceNo.current),
      React.createElement(Badge, { tone: 'success' }, plan.name + ' 訂閱已啟用'),
      React.createElement(Button, { variant: 'secondary', full: true, onClick: onDone || onClose, style: { marginTop: 8 } }, '完成')
    )
  );
}

