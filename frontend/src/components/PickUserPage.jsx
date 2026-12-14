import React from 'react';

export default function PickUserPage({ onBack, onSelectPencari, onSelectPemilik }) {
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

        <div className="pick-heading">
          <h2 className="fp-title">Masuk Sebagai Apa?</h2>
          <p className="fp-desc">
            Pilih peran yang sesuai agar pengalaman KosFinder lebih tepat untuk
            kebutuhanmu.
          </p>
        </div>

        {/* Info mini card */}
        <div className="pick-info-card">
          <div className="pick-info-icon" aria-hidden="true">
            i
          </div>
          <p className="pick-info-text">
            Kamu bisa memilih sebagai pencari kos atau pemilik kos.
          </p>
        </div>

        {/* Role options */}
        <div className="pick-roles-list">
          <button
            type="button"
            className="pick-role-card"
            onClick={onSelectPencari}
          >
            <div className="pick-role-icon" aria-hidden="true">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <circle cx="11" cy="11" r="6.5" stroke="currentColor" strokeWidth="2.1" />
                <path
                  d="M16 16L20 20"
                  stroke="currentColor"
                  strokeWidth="2.1"
                  strokeLinecap="round"
                />
              </svg>
            </div>
            <div className="pick-role-body">
              <div className="pick-role-title">Pencari Kos</div>
              <div className="pick-role-desc">
                Cari kos, simpan favorit, chat pemilik, dan lakukan booking.
              </div>
            </div>
            <svg
              className="pick-role-chevron"
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M9 6L15 12L9 18"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>

          <button
            type="button"
            className="pick-role-card"
            onClick={onSelectPemilik}
          >
            <div className="pick-role-icon" aria-hidden="true">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <path
                  d="M3 10.5L12 3L21 10.5V20C21 20.55 20.55 21 20 21H4C3.45 21 3 20.55 3 20V10.5Z"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M9 21V13H15V21"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <div className="pick-role-body">
              <div className="pick-role-title">Pemilik Kos</div>
              <div className="pick-role-desc">
                Kelola data kos, update kamar tersedia, dan balas pesan calon penyewa.
              </div>
            </div>
            <svg
              className="pick-role-chevron"
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M9 6L15 12L9 18"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>

        <p className="auth-legal-note">
          Pilih salah satu peran untuk melanjutkan proses masuk.
        </p>
      </div>
    </div>
  );
}
