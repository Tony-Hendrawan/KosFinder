import React, { useState } from 'react';
import SeekerBottomNav from './SeekerBottomNav';

export function KosCard({ kos, onToggleFavorite, onOpenDetail, compareBadge }) {
  return (
    <article className="kos-card">
      <div className="kos-card-thumb" style={{ background: kos.imageBg }}>
        {kos.image ? (
          <img src={kos.image} alt={kos.name} className="kos-thumb-img" />
        ) : (
          <div className="kos-thumb-art">
            <svg width="36" height="36" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M3 10.5L12 3L21 10.5V20C21 20.55 20.55 21 20 21H4C3.45 21 3 20.55 3 20V10.5Z"
                stroke={kos.accentColor}
                strokeWidth="1.8"
              />
              <path d="M9 21V13H15V21" stroke={kos.accentColor} strokeWidth="1.8" />
            </svg>
            <span style={{ fontSize: 11, fontWeight: 600, color: kos.accentColor }}>
              {kos.type} • {kos.facilities.slice(0, 3).join(' • ')}
            </span>
          </div>
        )}

        <span
          className={`kos-status-pill ${kos.status === 'Terbatas' ? 'warn' : ''}`}
        >
          {compareBadge || kos.status}
        </span>

        <button
          type="button"
          className="kos-fav-btn"
          onClick={(e) => {
            e.stopPropagation();
            onToggleFavorite(kos.id);
          }}
          aria-label={kos.isFavorite ? 'Hapus dari favorit' : 'Simpan ke favorit'}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
            <path
              d="M12 20.5L10.55 19.18C5.4 14.51 2 11.43 2 7.65C2 4.57 4.42 2.15 7.5 2.15C9.24 2.15 10.91 2.96 12 4.24C13.09 2.96 14.76 2.15 16.5 2.15C19.58 2.15 22 4.57 22 7.65C22 11.43 18.6 14.51 13.45 19.18L12 20.5Z"
              stroke="#E11D48"
              strokeWidth="2"
              fill={kos.isFavorite ? '#E11D48' : 'none'}
            />
          </svg>
        </button>
      </div>

      <div>
        <h3 className="kos-card-title">{kos.name}</h3>
        <p className="kos-card-sub">{kos.distanceText}</p>
      </div>

      <div className="kos-card-footer">
        <span className="kos-price">{kos.priceText}</span>
        <button
          type="button"
          className="kos-detail-btn"
          onClick={() => onOpenDetail(kos)}
        >
          Detail
        </button>
      </div>
    </article>
  );
}

export default function SeekerHomePage({
  kosList,
  onToggleFavorite,
  onOpenDetail,
  onOpenSearch,
  onOpenNotifications,
  onNavigate,
}) {
  const [showTip, setShowTip] = useState(true);
  const [priceChip, setPriceChip] = useState('Rp 1-2jt');
  const [distanceChip, setDistanceChip] = useState('1 km');

  return (
    <div className="app-page">
      <header className="top-app-bar">
        <div className="top-bar-left">
          <img
            src="/images/avatar-user.png"
            alt="John Doe"
            className="avatar-img"
          />
          <div>
            <div className="top-bar-title">Halo, John Doe</div>
            <div className="top-bar-subtitle">Cari kos nyaman hari ini</div>
          </div>
        </div>
        <button
          type="button"
          className="icon-circle-btn"
          onClick={onOpenNotifications}
          aria-label="Notifikasi"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
            <path
              d="M15 17H20L18.6 15.6C18.2 15.2 18 14.7 18 14.2V11C18 7.9 15.8 5.3 13 4.7V4C13 3.4 12.6 3 12 3C11.4 3 11 3.4 11 4V4.7C8.2 5.3 6 7.9 6 11V14.2C6 14.7 5.8 15.2 5.4 15.6L4 17H9M15 17V18C15 19.7 13.7 21 12 21C10.3 21 9 19.7 9 18V17M15 17H9"
              stroke="#2F6EB5"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </header>

      <div className="app-body">
        <h1 className="hero-headline">Temukan kos terbaik untukmu</h1>

        {showTip && (
          <div className="tip-banner">
            <div>
              <div className="tip-banner-title">Langkah Pemesanan Kos:</div>
              <div className="tip-banner-text">
                Pilih jarak → Lihat badge → Ajukan sewa
              </div>
            </div>
            <button
              type="button"
              className="tip-close-btn"
              onClick={() => setShowTip(false)}
              aria-label="Tutup panduan"
            >
              ×
            </button>
          </div>
        )}

        <button type="button" className="search-bar-pill" onClick={onOpenSearch}>
          <span className="search-bar-placeholder">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <circle cx="11" cy="11" r="6.5" stroke="#2F6EB5" strokeWidth="2" />
              <path d="M16 16L20 20" stroke="#2F6EB5" strokeWidth="2" strokeLinecap="round" />
            </svg>
            <span>Cari kos di daerah...</span>
          </span>
          <span className="search-bar-action" aria-hidden="true">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <path
                d="M4 7H20M7 12H17M10 17H14"
                stroke="#FFFFFF"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </span>
        </button>

        <div className="criteria-count">
          Menampilkan {kosList.length} kos sesuai kriteria
        </div>

        <section className="filter-group-card">
          <div className="filter-group-title">Harga maksimum</div>
          <div className="chip-row">
            {['< Rp 1jt', 'Rp 1-2jt', '> Rp 2jt'].map((item) => (
              <button
                key={item}
                type="button"
                className={`chip-btn ${priceChip === item ? 'active' : ''}`}
                onClick={() => setPriceChip(item)}
              >
                {item}
              </button>
            ))}
          </div>
        </section>

        <section className="filter-group-card">
          <div className="filter-group-title">Jarak dari Kampus</div>
          <div className="chip-row">
            {['500 m', '1 km', '2 km', '3 km'].map((item) => (
              <button
                key={item}
                type="button"
                className={`chip-btn ${distanceChip === item ? 'active' : ''}`}
                onClick={() => setDistanceChip(item)}
              >
                {item}
              </button>
            ))}
          </div>
        </section>

        {kosList.map((kos) => (
          <KosCard
            key={kos.id}
            kos={kos}
            onToggleFavorite={onToggleFavorite}
            onOpenDetail={onOpenDetail}
          />
        ))}
      </div>

      <SeekerBottomNav activeTab="seeker-home" onNavigate={onNavigate} />
    </div>
  );
}
