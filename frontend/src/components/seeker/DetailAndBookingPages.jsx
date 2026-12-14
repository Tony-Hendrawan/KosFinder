import React, { useState } from 'react';

function BookingStepper({ step }) {
  return (
    <div className="stepper-wrap" aria-label={`Langkah ${step} dari 3`}>
      <div className={`step-dot ${step > 1 ? 'done' : 'active'}`}>
        {step > 1 ? '✓' : ''}
      </div>
      <div className={`step-line ${step > 1 ? 'done' : ''}`} />
      <div className={`step-dot ${step > 2 ? 'done' : step === 2 ? 'active' : ''}`}>
        {step > 2 ? '✓' : ''}
      </div>
      <div className={`step-line ${step > 2 ? 'done' : ''}`} />
      <div className={`step-dot ${step === 3 ? 'done' : ''}`}>
        {step === 3 ? '✓' : ''}
      </div>
    </div>
  );
}

export function DetailKosPage({
  kos,
  isCompareMode = false,
  compareSelection = [],
  onBack,
  onToggleFavorite,
  onCompareKos,
  onChat,
  onStartBooking,
}) {
  const isAlreadySelected =
    isCompareMode && compareSelection.some((item) => item.id === kos.id);
  return (
    <div className="app-page no-nav" style={{ paddingBottom: 92 }}>
      <header className="top-app-bar">
        <div className="top-bar-left">
          <button
            type="button"
            className="icon-circle-btn"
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
          <div className="top-bar-title">Detail Kos</div>
        </div>
        <BookingStepper step={1} />
        <button
          type="button"
          className="icon-circle-btn"
          onClick={() => onToggleFavorite(kos.id)}
          aria-label="Favorit"
        >
          {kos.isFavorite ? '♥' : '♡'}
        </button>
      </header>

      <div className="app-body">
        <div
          className="kos-card-thumb"
          style={{ background: kos.imageBg, height: 210, borderRadius: 24 }}
        >
          <img src={kos.image} alt={kos.name} className="kos-thumb-img" />
        </div>

        <div>
          <h1 style={{ fontSize: 22, fontWeight: 700, color: '#191C20' }}>{kos.name}</h1>
          <p style={{ fontSize: 12.5, color: '#727782', marginTop: 4 }}>
            {kos.address} • {kos.distanceText}
          </p>
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <div>
            <div style={{ fontSize: 22, fontWeight: 700, color: '#2F6EB5' }}>
              Rp {kos.price.toLocaleString('id-ID')}
            </div>
            <div style={{ fontSize: 12, color: '#727782' }}>per bulan</div>
          </div>
          <span
            style={{
              background: '#e6f7ee',
              color: '#1c8554',
              padding: '6px 14px',
              borderRadius: 999,
              fontSize: 12,
              fontWeight: 600,
            }}
          >
            ● {kos.status}
          </span>
        </div>

        <div>
          <div className="filter-group-title">Fasilitas</div>
          <div className="facility-grid">
            {['WiFi', 'AC', 'KM Dalam', 'Parkir', 'Bebas Jam Malam', 'Tidak Termasuk Listrik'].map(
              (item) => (
                <div
                  key={item}
                  style={{
                    background: '#f1f5fc',
                    borderRadius: 14,
                    padding: '12px 14px',
                    fontSize: 12.5,
                    fontWeight: 600,
                    color: '#191C20',
                  }}
                >
                  {item}
                </div>
              )
            )}
          </div>
        </div>
      </div>

      <div
        style={{
          position: 'sticky',
          bottom: 0,
          background: '#ffffff',
          borderTop: '1px solid #eef0f6',
          padding: '12px 22px',
          display: 'flex',
          gap: 12,
          marginTop: 20,
        }}
      >
        <button
          type="button"
          className="btn-outline-pill"
          style={{ flex: 0.7 }}
          onClick={onChat}
        >
          Chat
        </button>
        {isCompareMode ? (
          <button
            type="button"
            className="btn-primary-pill"
            style={{ flex: 2 }}
            onClick={() => (isAlreadySelected ? onBack() : onCompareKos(kos))}
          >
            {isAlreadySelected
              ? 'Sudah Dipilih (Pilih Kos ke-2)'
              : 'Bandingkan Kos'}
          </button>
        ) : (
          <button
            type="button"
            className="btn-primary-pill"
            style={{ flex: 2 }}
            onClick={onStartBooking}
          >
            Booking Sekarang
          </button>
        )}
      </div>
    </div>
  );
}

export function BookingFlowPage({
  kos,
  onBack,
  onChatOwner,
  onViewHistory,
  onBackHome,
}) {
  const [step, setStep] = useState(1);
  const [paymentType, setPaymentType] = useState('dp');
  const [method, setMethod] = useState('Virtual Account BCA');

  const fullPrice = (kos.price || 1500000) + 25000;
  const fullPriceText = `Rp ${fullPrice.toLocaleString('id-ID')}`;
  const paidAmount = paymentType === 'dp' ? 'Rp 500.000' : fullPriceText;

  return (
    <div className="app-page no-nav">
      <header className="top-app-bar">
        <div className="top-bar-left">
          <button
            type="button"
            className="icon-circle-btn"
            onClick={() => (step > 1 && step < 3 ? setStep(step - 1) : onBack())}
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
          <div className="top-bar-title">Booking Kos</div>
        </div>
        <BookingStepper step={step} />
      </header>

      <div className="app-body">
        {step === 1 && (
          <>
            <div className="compare-mini-card">
              <img
                src={kos.image}
                alt={kos.name}
                className="compare-mini-thumb compare-mini-thumb-img"
              />
              <div>
                <div style={{ fontSize: 15, fontWeight: 700 }}>{kos.name}</div>
                <div style={{ fontSize: 12, color: '#727782' }}>{kos.address}</div>
                <div style={{ fontSize: 14, fontWeight: 700, color: '#2F6EB5' }}>
                  {kos.priceText}
                </div>
              </div>
            </div>

            <div className="fp-card" style={{ gap: 14 }}>
              <div>
                <div className="login-field-label" style={{ marginBottom: 6 }}>
                  Tanggal Masuk
                </div>
                <input
                  type="text"
                  defaultValue="12 Juni 2026"
                  className="login-input-wrap"
                  style={{ padding: '0 16px' }}
                />
              </div>
              <div>
                <div className="login-field-label" style={{ marginBottom: 6 }}>
                  Durasi Sewa
                </div>
                <input
                  type="text"
                  defaultValue="1 Bulan"
                  className="login-input-wrap"
                  style={{ padding: '0 16px' }}
                />
              </div>
              <div>
                <div className="login-field-label" style={{ marginBottom: 6 }}>
                  Nama Pemesan
                </div>
                <input
                  type="text"
                  defaultValue="John Doe"
                  className="login-input-wrap"
                  style={{ padding: '0 16px' }}
                />
              </div>
              <div>
                <div className="login-field-label" style={{ marginBottom: 6 }}>
                  Nomor HP
                </div>
                <input
                  type="text"
                  defaultValue="0812-3456-7890"
                  className="login-input-wrap"
                  style={{ padding: '0 16px' }}
                />
              </div>
              <div>
                <div className="login-field-label" style={{ marginBottom: 6 }}>
                  Catatan
                </div>
                <textarea
                  defaultValue="Saya ingin booking kamar yang dekat jendela."
                  rows={2}
                  style={{
                    width: '100%',
                    borderRadius: 16,
                    border: '1px solid #e1e2e9',
                    padding: 14,
                    fontFamily: 'inherit',
                    fontSize: 13.5,
                  }}
                />
              </div>
            </div>

            <button
              type="button"
              className="login-primary-btn"
              onClick={() => setStep(2)}
            >
              Lanjut Pembayaran
            </button>
          </>
        )}

        {step === 2 && (
          <>
            <div className="profile-menu-card" style={{ padding: 16 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10 }}>
                <span style={{ color: '#424751', fontSize: 13 }}>{kos.name}</span>
                <span style={{ fontWeight: 700, fontSize: 13 }}>1 Bulan</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10 }}>
                <span style={{ color: '#424751', fontSize: 13 }}>Pembayaran DP</span>
                <span style={{ fontWeight: 700, fontSize: 13 }}>Rp 500.000</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: '#424751', fontSize: 13 }}>Pembayaran Penuh</span>
                <span style={{ fontWeight: 700, fontSize: 13 }}>{fullPriceText}</span>
              </div>
            </div>

            <div className="filter-group-title" style={{ marginBottom: -4 }}>
              Jenis Pembayaran
            </div>

            {[
              {
                id: 'dp',
                title: 'Bayar DP',
                desc: 'Amankan kamar dengan pembayaran awal.',
              },
              {
                id: 'full',
                title: 'Bayar Penuh',
                desc: 'Lunasi seluruh tagihan booking sekarang.',
              },
            ].map((opt) => (
              <button
                key={opt.id}
                type="button"
                className={`pick-role-card ${paymentType === opt.id ? 'selected' : ''}`}
                style={{ padding: '14px 16px' }}
                onClick={() => setPaymentType(opt.id)}
              >
                <div
                  className={`step-dot ${paymentType === opt.id ? 'done' : ''}`}
                  style={{ flexShrink: 0 }}
                >
                  {paymentType === opt.id ? '●' : ''}
                </div>
                <div>
                  <div style={{ fontSize: 14.5, fontWeight: 700 }}>{opt.title}</div>
                  <div style={{ fontSize: 12, color: '#727782' }}>{opt.desc}</div>
                </div>
              </button>
            ))}

            <div className="filter-group-title" style={{ marginBottom: -4 }}>
              Metode
            </div>

            <div className="profile-menu-card">
              {[
                { name: 'Virtual Account BCA', sub: 'Dicek otomatis' },
                { name: 'E-Wallet', sub: 'OVO, DANA, GoPay' },
              ].map((m) => (
                <button
                  key={m.name}
                  type="button"
                  className="profile-menu-item"
                  style={{
                    background: method === m.name ? '#f1f6fd' : '#ffffff',
                  }}
                  onClick={() => setMethod(m.name)}
                >
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 14, fontWeight: 700 }}>{m.name}</div>
                    <div style={{ fontSize: 12, color: '#727782' }}>{m.sub}</div>
                  </div>
                  <span style={{ color: '#2F6EB5', fontWeight: 700 }}>
                    {method === m.name ? '✓' : '›'}
                  </span>
                </button>
              ))}
            </div>

            <button
              type="button"
              className="login-primary-btn"
              onClick={() => setStep(3)}
            >
              Bayar Sekarang
            </button>
          </>
        )}

        {step === 3 && (
          <>
            <div style={{ textAlign: 'center', padding: '14px 0' }}>
              <div
                className="fp-success-ring"
                style={{ margin: '0 auto 18px', width: 96, height: 96 }}
              >
                <div
                  className="fp-success-circle"
                  style={{ width: 66, height: 66, fontSize: 28, color: '#ffffff' }}
                >
                  ✓
                </div>
              </div>
              <h2 style={{ fontSize: 24, fontWeight: 700, marginBottom: 8 }}>
                Pembayaran Berhasil
              </h2>
              <p style={{ fontSize: 13, color: '#727782', lineHeight: '20px' }}>
                Transaksi kos berhasil diproses. Detail booking sudah tersimpan di
                aktivitas akun.
              </p>
            </div>

            <div className="profile-menu-card" style={{ padding: 18 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 12 }}>
                <span style={{ color: '#727782', fontSize: 13 }}>ID Transaksi</span>
                <span style={{ fontWeight: 700, fontSize: 13 }}>KF-260612-001</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 12 }}>
                <span style={{ color: '#727782', fontSize: 13 }}>Total Dibayar</span>
                <span style={{ fontWeight: 700, fontSize: 13 }}>{paidAmount}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ color: '#727782', fontSize: 13 }}>Status</span>
                <span
                  style={{
                    background: '#e6f7ee',
                    color: '#1c8554',
                    padding: '4px 12px',
                    borderRadius: 999,
                    fontSize: 12,
                    fontWeight: 600,
                  }}
                >
                  Berhasil
                </span>
              </div>
            </div>

            <div className="tip-banner">
              <div>
                <div className="tip-banner-title">Setelah ini</div>
                <div className="tip-banner-text">
                  Pesanan diteruskan ke pemilik kos, konfirmasi akan dikirim ke email
                  Anda.
                </div>
              </div>
            </div>

            <button
              type="button"
              className="btn-outline-pill"
              style={{ flex: 'none', width: '100%' }}
              onClick={onChatOwner}
            >
              Tanya pemilik
            </button>

            <div className="dual-btn-row">
              <button
                type="button"
                className="btn-outline-pill"
                onClick={onViewHistory}
              >
                Lihat Riwayat
              </button>
              <button
                type="button"
                className="btn-primary-pill"
                onClick={onBackHome}
              >
                Kembali Home
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
