import React from 'react';

const SLIDES = [
  {
    id: 0,
    title: 'Temukan kos terbaik di sekitarmu',
    description:
      'Cari hunian yang nyaman, strategis, dan sesuai kebutuhan dengan filter pencarian yang lebih cerdas.',
    stepLabel: '1 dari 3',
    cta: 'Lanjut',
  },
  {
    id: 1,
    title: 'Booking kos jadi lebih praktis',
    description:
      'Pilih kos favorit, hubungi pemilik, dan rencanakan kunjungan langsung dari aplikasi dalam beberapa langkah.',
    stepLabel: '2 dari 3',
    cta: 'Lanjut',
  },
  {
    id: 2,
    title: 'Transaksi aman dan terpercaya',
    description:
      'Nikmati proses pembayaran yang praktis dengan informasi biaya yang jelas dan pengalaman booking yang lebih tenang.',
    stepLabel: '3 dari 3',
    cta: 'Mulai Sekarang',
  },
];

function SlideIllustration({ slideIndex }) {
  if (slideIndex === 0) {
    return (
      <div className="onboarding-card">
        <div className="illus-circle-bg" />
        <div className="illus-phone">
          <div className="illus-phone-title">Cari Kos</div>
          <div className="illus-phone-bar" />
          <div className="illus-phone-bar-lg" />
        </div>
        <div className="illus-floating-pill" />
        <div className="illus-dot-soft" style={{ left: 32, bottom: 38 }} />
        <div className="illus-dot-blue" style={{ right: 26, bottom: 52 }} />
      </div>
    );
  }

  if (slideIndex === 1) {
    return (
      <div className="onboarding-card">
        <div className="illus-circle-bg" style={{ right: 32, top: 24 }} />
        <div className="illus-booking-card">
          <div className="illus-booking-banner">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M3 10.5L12 3L21 10.5V20C21 20.55 20.55 21 20 21H4C3.45 21 3 20.55 3 20V10.5Z"
                stroke="#2F6EB5"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M9 21V13H15V21"
                stroke="#2F6EB5"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <div className="illus-skeleton-line" style={{ width: '92%' }} />
          <div className="illus-skeleton-line" style={{ width: '68%' }} />
        </div>

        <div className="illus-booking-toast">
          <div className="illus-toast-check">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M5 13L9 17L19 7"
                stroke="#2F6EB5"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <span className="illus-toast-text">Booking cepat tanpa ribet</span>
        </div>

        <div className="illus-dot-blue" style={{ right: 16, bottom: 72 }} />
      </div>
    );
  }

  return (
    <div className="onboarding-card">
      <div className="illus-circle-bg" style={{ right: 32, top: 24 }} />
      <div className="illus-payment-card">
        <div className="illus-payment-header">Rp x.xxx.xxx</div>
        <div className="illus-payment-body">
          <div className="illus-skeleton-line" style={{ width: '88%' }} />
          <div className="illus-skeleton-line" style={{ width: '62%' }} />
        </div>
      </div>

      <div className="illus-payment-badge">
        <div className="illus-payment-check">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path
              d="M5 13L9 17L19 7"
              stroke="#FFFFFF"
              strokeWidth="2.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
        <span className="illus-payment-badge-text">Pembayaran aman</span>
      </div>
    </div>
  );
}

export default function OnboardingPage({ step, onNext, onSkip }) {
  const slide = SLIDES[step] || SLIDES[0];

  return (
    <div className="onboarding-screen">
      <div className="onboarding-glow-top" />

      <header className="onboarding-topbar">
        <span className="onboarding-logo">KosFinder</span>
        <button type="button" className="onboarding-skip-btn" onClick={onSkip}>
          Lewati
        </button>
      </header>

      <SlideIllustration slideIndex={step} />

      <div className="onboarding-content">
        <h2 className="onboarding-title">{slide.title}</h2>
        <p className="onboarding-desc">{slide.description}</p>
      </div>

      <footer className="onboarding-footer">
        <div className="onboarding-pagination">
          <div className="onboarding-dots" aria-label={`Halaman ${slide.stepLabel}`}>
            {SLIDES.map((item, idx) => (
              <span
                key={item.id}
                className={`onboarding-dot ${idx === step ? 'active' : ''}`}
              />
            ))}
          </div>
          <span className="onboarding-step-label">{slide.stepLabel}</span>
        </div>

        <button type="button" className="onboarding-cta" onClick={onNext}>
          {slide.cta}
        </button>
      </footer>
    </div>
  );
}
