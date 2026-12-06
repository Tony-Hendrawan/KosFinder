import React, { useState } from 'react';
import { authApi, setAuthSession } from '../api/client';

export default function RegisterPage({ onGoToLogin, onRegisterSuccess }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [statusMsg, setStatusMsg] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !password.trim() || !confirmPassword.trim()) {
      setStatusMsg({
        type: 'error',
        text: 'Lengkapi semua data pendaftaran terlebih dahulu.',
      });
      return;
    }
    if (password.length < 8) {
      setStatusMsg({
        type: 'error',
        text: 'Kata sandi minimal 8 karakter.',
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
    setLoading(true);
    setStatusMsg(null);
    try {
      const res = await authApi.register({
        full_name: name.trim(),
        email: email.trim(),
        password,
        role: 'pencari',
      });
      if (res.session) {
        setAuthSession(res.session, { full_name: name.trim(), email: email.trim(), role: 'pencari' });
      }
      onRegisterSuccess(email.trim());
    } catch (err) {
      setStatusMsg({
        type: 'error',
        text: err.message || 'Gagal mendaftar. Coba lagi.',
      });
    } finally {
      setLoading(false);
    }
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

        <div className="auth-page-heading">
          <h2 className="auth-page-title">Buat Akun Baru</h2>
          <p className="auth-page-desc">
            Lengkapi data singkat untuk mulai mencari kos favoritmu.
          </p>
        </div>

        {/* Trust mini card */}
        <div className="login-trust-card">
          <div className="auth-mini-icon-soft" aria-hidden="true">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <path
                d="M5 13L9 17L19 7"
                stroke="#2F6EB5"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <div className="login-mini-text">
            <div className="login-mini-title">Akun gratis, proses cepat</div>
            <div className="login-mini-subtitle">
              Simpan kos favorit dan lanjutkan booking kapan saja.
            </div>
          </div>
        </div>

        {/* Register form card */}
        <form className="login-card" onSubmit={handleSubmit}>
          <div className="login-field-group">
            <label className="login-field-label" htmlFor="reg-name">
              Nama Pengguna
            </label>
            <div className="login-input-wrap">
              <span className="login-input-icon" aria-hidden="true">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                  <circle cx="12" cy="8" r="3.5" fill="#2F6EB5" />
                  <path
                    d="M5 19.5C5 16.46 8.13 14 12 14C15.87 14 19 16.46 19 19.5"
                    fill="#2F6EB5"
                  />
                </svg>
              </span>
              <input
                id="reg-name"
                type="text"
                className="login-input-field"
                placeholder="Masukkan nama"
                value={name}
                onChange={(e) => setName(e.target.value)}
                autoComplete="name"
              />
            </div>
          </div>

          <div className="login-field-group">
            <label className="login-field-label" htmlFor="reg-email">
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
                id="reg-email"
                type="email"
                className="login-input-field"
                placeholder="Masukkan email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="email"
              />
            </div>
          </div>

          <div className="login-field-group">
            <label className="login-field-label" htmlFor="reg-password">
              Kata Sandi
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
                id="reg-password"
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
                aria-label={showPassword ? 'Sembunyikan kata sandi' : 'Tampilkan kata sandi'}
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
            <label className="login-field-label" htmlFor="reg-confirm-password">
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
                id="reg-confirm-password"
                type={showConfirmPassword ? 'text' : 'password'}
                className="login-input-field"
                placeholder="Ulangi kata sandi"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                autoComplete="new-password"
              />
              <button
                type="button"
                className="login-eye-btn"
                onClick={() => setShowConfirmPassword((prev) => !prev)}
                aria-label={
                  showConfirmPassword ? 'Sembunyikan konfirmasi kata sandi' : 'Tampilkan konfirmasi kata sandi'
                }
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

          {statusMsg && (
            <div className={`auth-status-banner ${statusMsg.type}`} role="status">
              {statusMsg.text}
            </div>
          )}

          <button type="submit" className="login-primary-btn" disabled={loading}>
            {loading ? 'Mendaftar...' : 'Daftar'}
          </button>
        </form>

        <p className="auth-legal-note">
          Dengan mendaftar, kamu menyetujui ketentuan KosFinder.
        </p>

        <footer className="auth-footer">
          <span className="login-footer-text">Sudah punya akun?</span>
          <button
            type="button"
            className="login-footer-register"
            onClick={onGoToLogin}
          >
            Masuk
          </button>
        </footer>
      </div>
    </div>
  );
}
