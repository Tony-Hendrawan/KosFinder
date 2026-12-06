import React, { useState } from 'react';
import { authApi } from '../api/client';

export default function ForgotPasswordPage({ onBackToLogin, onSendCode }) {
  const [email, setEmail] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email.trim()) {
      setErrorMsg('Masukkan email yang terdaftar terlebih dahulu.');
      return;
    }
    setLoading(true);
    setErrorMsg('');
    try {
      await authApi.forgotPassword(email.trim());
    } catch {
      // Allow continuing flow even if email rate-limit/SMTP isn't configured yet
    } finally {
      setLoading(false);
    }
    onSendCode(email.trim());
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
          onClick={onBackToLogin}
          aria-label="Kembali ke halaman login"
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
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
              <rect x="3" y="5" width="18" height="14" rx="3" fill="#DDE2EB" />
              <path
                d="M4 7L12 13L20 7"
                stroke="#FFFFFF"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <h2 className="fp-title">Lupa Kata Sandi?</h2>
          <p className="fp-desc">
            Masukkan email yang terdaftar. Kami akan mengirimkan kode verifikasi untuk
            mengatur ulang kata sandi.
          </p>
        </div>

        <form className="fp-card" onSubmit={handleSubmit}>
          <div className="login-field-group">
            <label className="login-field-label" htmlFor="fp-email">
              Email
            </label>
            <div className="login-input-wrap">
              <span className="login-input-icon" aria-hidden="true">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                  <rect
                    x="3"
                    y="5"
                    width="18"
                    height="14"
                    rx="3"
                    stroke="#727782"
                    strokeWidth="1.8"
                  />
                  <path
                    d="M4 7L12 13L20 7"
                    stroke="#727782"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
              <input
                id="fp-email"
                type="email"
                className="login-input-field"
                placeholder="Masukkan email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="email"
              />
            </div>
          </div>

          {errorMsg && (
            <div className="auth-status-banner error" role="status">
              {errorMsg}
            </div>
          )}

          <button type="submit" className="login-primary-btn" disabled={loading}>
            {loading ? 'Mengirim...' : 'Kirim Kode'}
          </button>
        </form>

        <footer className="auth-footer">
          <span className="login-footer-text">Ingat kata sandi?</span>
          <button
            type="button"
            className="login-footer-register"
            onClick={onBackToLogin}
          >
            Masuk
          </button>
        </footer>
      </div>
    </div>
  );
}
