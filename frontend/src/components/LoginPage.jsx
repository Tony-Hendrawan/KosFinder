import React, { useState } from 'react';
import { authApi, setAuthSession } from '../api/client';

export default function LoginPage({
  onGoToRegister,
  onGoToGoogleLogin,
  onGoToForgotPassword,
  onLoginSuccess,
}) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [statusMsg, setStatusMsg] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) {
      setStatusMsg({
        type: 'error',
        text: 'Masukkan email dan password terlebih dahulu.',
      });
      return;
    }
    setLoading(true);
    setStatusMsg(null);
    try {
      const res = await authApi.login({ email: email.trim(), password });
      setAuthSession(res.session, res.profile);
      onLoginSuccess(res);
    } catch (err) {
      setStatusMsg({
        type: 'error',
        text: err.message || 'Email atau password salah.',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-screen">
      <div className="login-glow-top" />
      <div className="login-glow-bottom" />

      <div className="login-container">
        <header className="login-header">
          <h1 className="login-brand-title">KosFinder</h1>
          <p className="login-brand-subtitle">Masuk untuk menemukan kos terbaikmu</p>
        </header>

        {/* Trust mini card */}
        <div className="login-trust-card">
          <div className="login-mini-icon-bg" aria-hidden="true">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path
                d="M3 10.5L12 3L21 10.5V20C21 20.55 20.55 21 20 21H4C3.45 21 3 20.55 3 20V10.5Z"
                stroke="#FFFFFF"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M9 21V13H15V21"
                stroke="#FFFFFF"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <div className="login-mini-text">
            <div className="login-mini-title">Cari kos jadi lebih mudah</div>
            <div className="login-mini-subtitle">
              Login untuk menyimpan favorit dan booking kos.
            </div>
          </div>
        </div>

        {/* Modern login card */}
        <form className="login-card" onSubmit={handleSubmit}>
          <div className="login-card-header">
            <h2 className="login-card-title">Masuk Akun</h2>
            <p className="login-card-desc">Gunakan email yang sudah terdaftar.</p>
          </div>

          <div className="login-field-group">
            <label className="login-field-label" htmlFor="login-email">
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
                    stroke="#2F6EB5"
                    strokeWidth="1.9"
                  />
                  <path
                    d="M4 7L12 13L20 7"
                    stroke="#2F6EB5"
                    strokeWidth="1.9"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
              <input
                id="login-email"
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
            <div className="login-label-row">
              <label className="login-field-label" htmlFor="login-password">
                Password
              </label>
              <button
                type="button"
                className="login-forgot-link"
                onClick={onGoToForgotPassword}
              >
                Lupa Password?
              </button>
            </div>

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
                id="login-password"
                type={showPassword ? 'text' : 'password'}
                className="login-input-field"
                placeholder="Masukkan password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="current-password"
              />
              <button
                type="button"
                className="login-eye-btn"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? 'Sembunyikan password' : 'Tampilkan password'}
              >
                {showPassword ? (
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                    <path
                      d="M3 3L21 21M10.58 10.58A2 2 0 0013.42 13.42M9.88 5.09A9.77 9.77 0 0112 4.86C17 4.86 20.5 9.2 21.5 12C21.12 13.06 20.36 14.37 19.28 15.56M6.61 6.61C4.52 8.03 3.12 10.17 2.5 12C3.5 14.8 7 19.14 12 19.14C13.73 19.14 15.32 18.62 16.69 17.78"
                      stroke="#727782"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                ) : (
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
                )}
              </button>
            </div>
          </div>

          {statusMsg && (
            <div className={`auth-status-banner ${statusMsg.type}`} role="status">
              {statusMsg.text}
            </div>
          )}

          <button type="submit" className="login-primary-btn" disabled={loading}>
            {loading ? 'Memproses...' : 'Masuk'}
          </button>

          <div className="login-divider">
            <span className="login-divider-line" />
            <span className="login-divider-text">atau</span>
            <span className="login-divider-line" />
          </div>
        </form>

        <div className="login-google-wrap">
          <button
            type="button"
            className="login-google-btn"
            onClick={onGoToGoogleLogin}
          >
            <span className="login-google-g">G</span>
            <span className="login-google-label">Masuk dengan Google</span>
          </button>
        </div>

        <footer className="login-footer">
          <span className="login-footer-text">Belum punya akun?</span>
          <button
            type="button"
            className="login-footer-register"
            onClick={onGoToRegister}
          >
            Daftar sekarang
          </button>
        </footer>
      </div>
    </div>
  );
}
