import React, { useState } from 'react';

const GOOGLE_ACCOUNTS = [
  { id: 'john-doe', initials: 'JD', name: 'John Doe', email: 'john.doe@gmail.com' },
  { id: 'john-work', initials: 'JW', name: 'John Work', email: 'j.doe@company.com' },
];

export default function GoogleLoginPage({ onBackToLogin, onContinue }) {
  const [selectedId, setSelectedId] = useState('john-doe');

  const handleContinue = () => {
    onContinue(selectedId);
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

        <button type="button" className="google-back-btn" onClick={onBackToLogin}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path
              d="M15 18L9 12L15 6"
              stroke="#424751"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span>Kembali</span>
        </button>

        {/* Header Google Card */}
        <section className="google-hero-card">
          <div className="google-hero-badge">G</div>
          <h2 className="google-hero-title">Pilih Akun Google</h2>
          <p className="google-hero-desc">
            Gunakan akun Google untuk melanjutkan ke KosFinder.
          </p>
        </section>

        {/* Account List Card */}
        <section className="google-list-card" aria-label="Daftar akun Google">
          {GOOGLE_ACCOUNTS.map((acc) => {
            const isSelected = selectedId === acc.id;
            return (
              <button
                key={acc.id}
                type="button"
                className={`google-account-row ${isSelected ? 'selected' : ''}`}
                onClick={() => setSelectedId(acc.id)}
              >
                <div className={`google-avatar ${isSelected ? 'selected' : ''}`}>
                  {acc.initials}
                </div>
                <div className="google-account-info">
                  <div className="google-account-name">{acc.name}</div>
                  <div className="google-account-email">{acc.email}</div>
                </div>
                <svg
                  className="google-row-chevron"
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M9 6L15 12L9 18"
                    stroke="#727782"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            );
          })}

          <button
            type="button"
            className={`google-account-row ${selectedId === 'other' ? 'selected' : ''}`}
            onClick={() => setSelectedId('other')}
          >
            <div className={`google-avatar ${selectedId === 'other' ? 'selected' : ''}`}>
              +
            </div>
            <div className="google-account-info">
              <div className="google-account-name">Gunakan akun lain</div>
            </div>
            <svg
              className="google-row-chevron"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M9 6L15 12L9 18"
                stroke="#727782"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </section>

        <div className="google-cta-wrap">
          <button
            type="button"
            className="login-primary-btn"
            onClick={handleContinue}
          >
            Lanjutkan
          </button>
        </div>

        <p className="auth-legal-note">
          KosFinder hanya menggunakan data dasar akun untuk proses login. Data akun tetap aman.
        </p>

        <div className="google-email-fallback">
          <button
            type="button"
            className="login-footer-register"
            onClick={onBackToLogin}
          >
            Masuk dengan email
          </button>
        </div>
      </div>
    </div>
  );
}
