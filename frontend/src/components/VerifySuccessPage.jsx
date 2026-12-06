import React from 'react';

export default function VerifySuccessPage({
  onNext,
  description = 'Identitas akun berhasil dikonfirmasi. Silakan lanjut untuk membuat kata sandi baru.',
  footerNote = 'Langkah berikutnya, buat kata sandi baru yang aman.',
}) {
  return (
    <div className="auth-screen">
      <div className="login-glow-top" />
      <div className="login-glow-bottom" />

      <div className="login-container">
        <header className="auth-brand-header">
          <h1 className="auth-brand-title">KosFinder</h1>
          <p className="auth-brand-subtitle">Temukan Kos Impianmu</p>
        </header>

        <section className="fp-success-card">
          <div className="fp-success-ring" aria-hidden="true">
            <div className="fp-success-circle">
              <svg width="34" height="34" viewBox="0 0 24 24" fill="none">
                <path
                  d="M5 13L9.5 17.5L19 7"
                  stroke="#FFFFFF"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </div>

          <h2 className="fp-success-title">Kode Berhasil Diverifikasi</h2>
          <p className="fp-success-desc">{description}</p>
        </section>

        <div className="fp-cta-below">
          <button type="button" className="login-primary-btn" onClick={onNext}>
            Lanjut
          </button>
        </div>

        {footerNote && <p className="auth-legal-note">{footerNote}</p>}
      </div>
    </div>
  );
}
