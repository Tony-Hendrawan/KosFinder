import React, { useState } from 'react';
import SeekerBottomNav from './SeekerBottomNav';
import { KosCard } from './SeekerHomePage';

export function CompareKosPage({ kosList, onBack, onOpenDetail, onNavigate }) {
  const kosA = kosList[2] || kosList[0];
  const kosB = kosList[3] || kosList[1];

  return (
    <div className="app-page">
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
          <div>
            <div className="top-bar-title">Bandingkan Kos</div>
            <div className="top-bar-subtitle">2 kos dipilih</div>
          </div>
        </div>
        <button
          type="button"
          className="icon-circle-btn"
          onClick={() => onNavigate('seeker-home')}
          aria-label="Tambah kos untuk dibandingkan"
        >
          +
        </button>
      </header>

      <div className="app-body">
        {[kosA, kosB].map((kos) => (
          <div key={kos.id} className="compare-mini-card">
            <img
              src={kos.image}
              alt={kos.name}
              className="compare-mini-thumb compare-mini-thumb-img"
            />
            <div>
              <div style={{ fontSize: 15, fontWeight: 700, color: '#191C20' }}>
                {kos.name}
              </div>
              <div style={{ fontSize: 12, color: '#727782', margin: '2px 0' }}>
                {kos.address}
              </div>
              <div style={{ fontSize: 14, fontWeight: 700, color: '#2F6EB5' }}>
                {kos.priceText}
              </div>
            </div>
          </div>
        ))}

        <div style={{ fontSize: 18, fontWeight: 700, color: '#191C20', marginTop: 4 }}>
          Perbandingan
        </div>

        <div className="compare-table">
          <div className="compare-row header">
            <div className="compare-cell">Aspek</div>
            <div className="compare-cell">Kos A</div>
            <div className="compare-cell">Kos B</div>
          </div>
          <div className="compare-row">
            <div className="compare-cell" style={{ color: '#727782' }}>Harga</div>
            <div className="compare-cell">Rp 1.500.000</div>
            <div className="compare-cell">Rp 950.000</div>
          </div>
          <div className="compare-row">
            <div className="compare-cell" style={{ color: '#727782' }}>Fasilitas</div>
            <div className="compare-cell">WiFi, AC, KM dalam</div>
            <div className="compare-cell">WiFi, parkir</div>
          </div>
          <div className="compare-row">
            <div className="compare-cell" style={{ color: '#727782' }}>Lokasi</div>
            <div className="compare-cell">1.2 km kampus</div>
            <div className="compare-cell">2.1 km kampus</div>
          </div>
          <div className="compare-row">
            <div className="compare-cell" style={{ color: '#727782' }}>Status</div>
            <div className="compare-cell">
              <span
                style={{
                  background: '#e6f7ee',
                  color: '#1c8554',
                  padding: '4px 10px',
                  borderRadius: 999,
                  fontSize: 11,
                  fontWeight: 600,
                }}
              >
                Tersedia
              </span>
            </div>
            <div className="compare-cell">
              <span
                style={{
                  background: '#fef3c7',
                  color: '#b45309',
                  padding: '4px 10px',
                  borderRadius: 999,
                  fontSize: 11,
                  fontWeight: 600,
                }}
              >
                Terbatas
              </span>
            </div>
          </div>
          <div className="compare-row">
            <div className="compare-cell" style={{ color: '#727782' }}>Rating</div>
            <div className="compare-cell">4.8/5</div>
            <div className="compare-cell">4.5/5</div>
          </div>
        </div>

        <div className="dual-btn-row" style={{ marginTop: 6 }}>
          <button
            type="button"
            className="btn-outline-pill"
            onClick={() => onNavigate('seeker-home')}
          >
            Tambah Kos
          </button>
          <button
            type="button"
            className="btn-primary-pill"
            onClick={() => onOpenDetail(kosA)}
          >
            Pilih Kos A
          </button>
          <button
            type="button"
            className="btn-primary-pill"
            onClick={() => onOpenDetail(kosB)}
          >
            Pilih Kos B
          </button>
        </div>
      </div>

      <SeekerBottomNav activeTab="seeker-compare" onNavigate={onNavigate} />
    </div>
  );
}

export function FavoritePage({
  kosList,
  onBack,
  onToggleFavorite,
  onOpenDetail,
  onNavigate,
}) {
  const [query, setQuery] = useState('');
  const [filterChip, setFilterChip] = useState('Semua');

  const favorites = kosList
    .filter((k) => k.isFavorite)
    .filter((k) => k.name.toLowerCase().includes(query.toLowerCase()))
    .filter((k) => (filterChip === 'Tersedia' ? k.status === 'Tersedia' : true))
    .sort((a, b) => {
      if (filterChip === 'Termurah') return a.price - b.price;
      if (filterChip === 'Terdekat') return a.distanceKm - b.distanceKm;
      return 0;
    });

  return (
    <div className="app-page">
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
          <div>
            <div className="top-bar-title">Favorit Kos</div>
            <div className="top-bar-subtitle">Kos yang sudah kamu simpan</div>
          </div>
        </div>
        <div className="icon-circle-btn" aria-hidden="true">
          ♡
        </div>
      </header>

      <div className="app-body">
        <div>
          <h1 style={{ fontSize: 26, fontWeight: 700, color: '#191C20', marginBottom: 4 }}>
            Kos favoritmu
          </h1>
          <p style={{ fontSize: 13, color: '#727782', lineHeight: '19px' }}>
            Bandingkan kos yang kamu sukai sebelum lanjut chat atau booking.
          </p>
        </div>

        <div className="search-bar-pill" style={{ padding: '10px 16px' }}>
          <span className="search-bar-placeholder" style={{ width: '100%' }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <circle cx="11" cy="11" r="6.5" stroke="#2F6EB5" strokeWidth="2" />
              <path d="M16 16L20 20" stroke="#2F6EB5" strokeWidth="2" strokeLinecap="round" />
            </svg>
            <input
              type="text"
              placeholder="Cari dari favorit..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              style={{
                border: 'none',
                outline: 'none',
                background: 'transparent',
                width: '100%',
                fontSize: 13.5,
              }}
            />
          </span>
        </div>

        <div className="chip-row">
          {['Semua', 'Tersedia', 'Termurah', 'Terdekat'].map((chip) => (
            <button
              key={chip}
              type="button"
              className={`chip-btn ${filterChip === chip ? 'active' : ''}`}
              onClick={() => setFilterChip(chip)}
            >
              {chip}
            </button>
          ))}
        </div>

        <div className="compare-mini-card" style={{ justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div className="avatar-circle">♡</div>
            <div>
              <div style={{ fontSize: 14, fontWeight: 700, color: '#191C20' }}>
                {favorites.length} kos tersimpan
              </div>
              <div style={{ fontSize: 12, color: '#727782' }}>
                Kos favorit bisa kamu buka lagi kapan saja.
              </div>
            </div>
          </div>
          <span style={{ fontSize: 13, fontWeight: 600, color: '#2F6EB5' }}>Kelola</span>
        </div>

        {favorites.map((kos) => (
          <KosCard
            key={kos.id}
            kos={kos}
            onToggleFavorite={onToggleFavorite}
            onOpenDetail={onOpenDetail}
          />
        ))}
      </div>

      <SeekerBottomNav activeTab="seeker-favorite" onNavigate={onNavigate} />
    </div>
  );
}
