import React, { useEffect } from 'react';

export default function FirstLoadingPage({ onNext }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onNext();
    }, 2000);
    return () => clearTimeout(timer);
  }, [onNext]);

  return (
    <div
      className="loading-screen"
      onClick={onNext}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') onNext();
      }}
      aria-label="Memuat KosFinder"
    >
      <div className="loading-overlay-blur" />

      <div className="loading-main">
        <div className="loading-welcome">Welcome to</div>

        <div className="loading-brand-area">
          <div className="loading-heading-wrap">
            <h1 className="loading-brand-title">KosFinder</h1>
            <div className="loading-ambient-light" />
          </div>

          <div className="loading-subtitle-wrap">
            <p className="loading-subtitle">Temukan Kos Impianmu</p>
          </div>
        </div>
      </div>
    </div>
  );
}
