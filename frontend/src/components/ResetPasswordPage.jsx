import React, { useState } from 'react';

function getStrengthLevel(pw) {
  if (!pw) return 0;
  let score = 0;
  if (pw.length >= 8) score += 1;
  if (/[A-Z]/.test(pw) && /[a-z]/.test(pw)) score += 1;
  if (/\d/.test(pw)) score += 1;
  if (/[^A-Za-z0-9]/.test(pw)) score += 1;
  return Math.max(score, pw.length > 0 ? 1 : 0);
}

export default function ResetPasswordPage({ onBack, onComplete }) {
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [statusMsg, setStatusMsg] = useState(null);

  const strength = getStrengthLevel(password);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (password.length < 8) {
      setStatusMsg({
        type: 'error',
        text: 'Kata sandi baru minimal 8 karakter.',
      });
      return;
    }
    if (password !== confirmPassword) {
      setStatusMsg({
        type: 'error',
        text: 'Konfirmasi kata sandi tidak cocok.',
      });
      return;
    }
    setStatusMsg({
      type: 'success',
      text: 'Kata sandi baru berhasil disimpan! Mengarahkan ke halaman Masuk...',
    });
    setTimeout(() => {
      onComplete();
    }, 1000);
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
            <span className="fp-asterisk-icon">***</span>
          </div>
          <h2 className="fp-title">Buat Kata Sandi Baru</h2>
          <p className="fp-desc">
            Gunakan kata sandi yang kuat agar akun KosFinder kamu tetap aman.
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="fp-card">
            <div className="login-field-group">
              <label className="login-field-label" htmlFor="reset-password">
                Kata Sandi Baru
              </label>
              <div className="login-input-wrap">
                <span className="login-input-icon" aria-hidden="true">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                    <rect
                      x="5"
                      y="11"
                      width="14"
                      height="10"
                      rx="2.5"
                      stroke="#2F6EB5"
                      strokeWidth="1.9"
                    />
                    <path
                      d="M8 11V7.5C8 5.29 9.79 3.5 12 3.5C14.21 3.5 16 5.29 16 7.5V11"
                      stroke="#2F6EB5"
                      strokeWidth="1.9"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
                <input
                  id="reset-password"
                  type={showPassword ? 'text' : 'password'}
                  className="login-input-field"
                  placeholder="Minimal 8 karakter"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  autoComplete="new-password"
                />
                <button
                  type="button"
                  className="login-eye-btn"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label="Toggle kata sandi baru"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                    <path
                      d="M2.5 12C3.5 9.2 7 4.86 12 4.86C17 4.86 20.5 9.2 21.5 12C20.5 14.8 17 19.14 12 19.14C7 19.14 3.5 14.8 2.5 12Z"
                      stroke="#727782"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <circle cx="12" cy="12" r="2.75" stroke="#727782" strokeWidth="1.8" />
                  </svg>
                </button>
              </div>
            </div>

            <div className="login-field-group">
              <label className="login-field-label" htmlFor="reset-confirm">
                Ulangi Kata Sandi
              </label>
              <div className="login-input-wrap">
                <span className="login-input-icon" aria-hidden="true">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                    <rect
                      x="5"
                      y="11"
                      width="14"
                      height="10"
                      rx="2.5"
                      stroke="#2F6EB5"
                      strokeWidth="1.9"
                    />
                    <path
                      d="M8 11V7.5C8 5.29 9.79 3.5 12 3.5C14.21 3.5 16 5.29 16 7.5V11"
                      stroke="#2F6EB5"
                      strokeWidth="1.9"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
                <input
                  id="reset-confirm"
                  type={showConfirm ? 'text' : 'password'}
                  className="login-input-field"
                  placeholder="Ulangi kata sandi baru"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  autoComplete="new-password"
                />
                <button
                  type="button"
                  className="login-eye-btn"
                  onClick={() => setShowConfirm((prev) => !prev)}
                  aria-label="Toggle konfirmasi kata sandi baru"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                    <path
                      d="M2.5 12C3.5 9.2 7 4.86 12 4.86C17 4.86 20.5 9.2 21.5 12C20.5 14.8 17 19.14 12 19.14C7 19.14 3.5 14.8 2.5 12Z"
                      stroke="#727782"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <circle cx="12" cy="12" r="2.75" stroke="#727782" strokeWidth="1.8" />
                  </svg>
                </button>
              </div>
            </div>

            <div className="pw-strength-wrap">
              <div className="pw-strength-label">Keamanan kata sandi</div>
              <div className="pw-strength-bars">
                {[1, 2, 3, 4].map((seg) => (
                  <span
                    key={seg}
                    className={`pw-strength-seg ${strength >= seg ? 'active' : ''}`}
                  />
                ))}
              </div>
              <div className="pw-strength-hint">
                Gunakan kombinasi huruf, angka, dan simbol.
              </div>
            </div>
          </div>

          <div className="fp-cta-below">
            {statusMsg && (
              <div className={`auth-status-banner ${statusMsg.type}`} role="status">
                {statusMsg.text}
              </div>
            )}
            <button type="submit" className="login-primary-btn">
              Simpan Kata Sandi
            </button>
          </div>
        </form>

        <p className="auth-legal-note">
          Setelah disimpan, kamu dapat masuk dengan kata sandi baru.
        </p>
      </div>
    </div>
  );
}
