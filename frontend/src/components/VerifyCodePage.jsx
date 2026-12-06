import React, { useRef, useState } from 'react';

export default function VerifyCodePage({ onBack, onVerified }) {
  const [digits, setDigits] = useState(['', '', '', '']);
  const [statusMsg, setStatusMsg] = useState(null);
  const inputRefs = useRef([]);

  const handleChange = (index, value) => {
    const clean = value.replace(/\D/g, '').slice(-1);
    const next = [...digits];
    next[index] = clean;
    setDigits(next);
    setStatusMsg(null);
    if (clean && index < 3) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index, e) => {
    if (e.key === 'Backspace' && !digits[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e) => {
    const pasted = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 4);
    if (!pasted) return;
    e.preventDefault();
    const next = ['', '', '', ''];
    for (let i = 0; i < pasted.length; i += 1) {
      next[i] = pasted[i];
    }
    setDigits(next);
    const focusIdx = Math.min(pasted.length, 3);
    inputRefs.current[focusIdx]?.focus();
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (digits.some((d) => !d)) {
      setStatusMsg({
        type: 'error',
        text: 'Masukkan 4 digit kode verifikasi terlebih dahulu.',
      });
      return;
    }
    onVerified();
  };

  const handleResend = () => {
    setStatusMsg({
      type: 'success',
      text: 'Kode verifikasi baru telah dikirim ke email Anda.',
    });
  };

  return (
    <div className="auth-screen">
      <div className="login-glow-top" />
      <div className="login-glow-bottom" />

      <div className="login-container">
        <header className="auth-brand-header">
          <h1 className="auth-brand-title">KosFinder</h1>
          <p className="auth-brand-subtitle">Temukan Kos Impianmu</p>
        </header>

        <button
          type="button"
          className="fp-back-icon-btn"
          onClick={onBack}
          aria-label="Kembali"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
            <path
              d="M15 18L9 12L15 6"
              stroke="#191C20"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>

        <div className="fp-hero-center">
          <div className="fp-circle-badge" aria-hidden="true">
            <div className="otp-dots-icon">
              <span />
              <span />
              <span />
              <span />
            </div>
          </div>
          <h2 className="fp-title">Verifikasi Kode</h2>
          <p className="fp-desc">
            Kami sudah mengirimkan kode ke email Anda. Masukkan kode 4 digit untuk
            melanjutkan.
          </p>
        </div>

        <form className="fp-card" onSubmit={handleSubmit}>
          <div className="otp-label">Kode Verifikasi</div>
          <div className="otp-grid" onPaste={handlePaste}>
            {digits.map((digit, idx) => (
              <input
                key={idx}
                ref={(el) => {
                  inputRefs.current[idx] = el;
                }}
                type="text"
                inputMode="numeric"
                maxLength={1}
                className={`otp-box ${digit ? 'filled' : ''}`}
                value={digit}
                onChange={(e) => handleChange(idx, e.target.value)}
                onKeyDown={(e) => handleKeyDown(idx, e)}
                aria-label={`Digit ${idx + 1}`}
              />
            ))}
          </div>

          <div className="otp-resend-row">
            <span className="otp-resend-text">Belum menerima kode?</span>
            <button type="button" className="otp-resend-link" onClick={handleResend}>
              Kirim ulang
            </button>
          </div>

          {statusMsg && (
            <div className={`auth-status-banner ${statusMsg.type}`} role="status">
              {statusMsg.text}
            </div>
          )}

          <button type="submit" className="login-primary-btn">
            Verifikasi
          </button>
        </form>

        <p className="auth-legal-note">
          Kode berlaku selama 5 menit. Periksa folder spam jika belum masuk.
        </p>
      </div>
    </div>
  );
}
