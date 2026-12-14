import React, { useState } from 'react';
import SeekerBottomNav from './SeekerBottomNav';
import { KosCard } from './SeekerHomePage';

export function SearchPage({
  kosList,
  isCompareMode = false,
  compareSelection = [],
  searchFilters = null,
  onResetFilters,
  onBack,
  onOpenFilter,
  onOpenNotifications,
  onToggleFavorite,
  onOpenDetail,
  onNavigate,
}) {
  const [sortBy, setSortBy] = useState('Paling cocok');

  const filtered = kosList.filter((k) => {
    if (!searchFilters) return true;
    if (searchFilters.maxPrice === '< Rp 1jt' && k.price >= 1000000) return false;
    if (searchFilters.maxPrice === 'Rp 1-2jt' && (k.price < 1000000 || k.price > 2000000)) {
      return false;
    }
    if (searchFilters.maxPrice === '> Rp 2jt' && k.price <= 2000000) return false;
    if (searchFilters.kosType && searchFilters.kosType !== 'Semua' && k.type !== searchFilters.kosType) {
      return false;
    }
    if (searchFilters.maxDistance && k.distanceKm > searchFilters.maxDistance) {
      return false;
    }
    if (searchFilters.facilities && searchFilters.facilities.length > 0) {
      const hasAll = searchFilters.facilities.every((f) => k.facilities.includes(f));
      if (!hasAll) return false;
    }
    return true;
  });

  const sorted = [...filtered].sort((a, b) => {
    if (sortBy === 'Termurah') return a.price - b.price;
    if (sortBy === 'Terdekat') return a.distanceKm - b.distanceKm;
    return 0;
  });

  const filterSummaryParts = [];
  if (searchFilters?.maxPrice && searchFilters.maxPrice !== 'Semua') {
    filterSummaryParts.push(searchFilters.maxPrice);
  }
  if (searchFilters?.kosType && searchFilters.kosType !== 'Semua') {
    filterSummaryParts.push(searchFilters.kosType);
  }
  if (searchFilters?.facilities?.length) {
    filterSummaryParts.push(searchFilters.facilities.join(' • '));
  }
  const filterSummaryText =
    filterSummaryParts.length > 0
      ? filterSummaryParts.join(' • ')
      : 'Semua budget • Semua tipe • Purwokerto';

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
            <div className="top-bar-title">
              {isCompareMode
                ? compareSelection.length === 0
                  ? 'Pilih Kos ke-1'
                  : 'Pilih Kos ke-2'
                : 'Hasil Pencarian'}
            </div>
            <div className="top-bar-subtitle">
              Purwokerto • {sorted.length} kos ditemukan
            </div>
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
        {isCompareMode && (
          <div className="tip-banner">
            <div>
              <div className="tip-banner-title">
                {compareSelection.length === 0
                  ? 'Langkah 1/2: Pilih Kos Pertama'
                  : 'Langkah 2/2: Pilih Kos Kedua'}
              </div>
              <div className="tip-banner-text">
                {compareSelection.length === 0
                  ? 'Buka detail kos yang ingin dibandingkan, lalu klik Bandingkan Kos.'
                  : `Membandingkan dengan ${compareSelection[0].name}. Pilih kos ke-2 untuk melihat komparasi.`}
              </div>
            </div>
          </div>
        )}

        <div className="search-summary-card">
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <circle cx="11" cy="11" r="6.5" stroke="#2F6EB5" strokeWidth="2.2" />
              <path d="M16 16L20 20" stroke="#2F6EB5" strokeWidth="2.2" strokeLinecap="round" />
            </svg>
            <div>
              <div style={{ fontSize: 14, fontWeight: 700, color: '#191C20' }}>
                Kos dekat Telkom Purwokerto
              </div>
              <div style={{ fontSize: 12, color: '#727782' }}>
                {filterSummaryText}
              </div>
            </div>
          </div>
          <button type="button" className="filter-pill-btn" onClick={onOpenFilter}>
            Filter
          </button>
        </div>

        <div className="chip-row">
          {['Paling cocok', 'Termurah', 'Terdekat'].map((chip) => (
            <button
              key={chip}
              type="button"
              className={`chip-btn ${sortBy === chip ? 'active' : ''}`}
              onClick={() => setSortBy(chip)}
            >
              {chip}
            </button>
          ))}
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <span style={{ fontSize: 16, fontWeight: 700, color: '#191C20' }}>
            {sorted.length} kos tersedia
          </span>
          <span style={{ fontSize: 12, color: '#727782' }}>Urutkan: Relevan</span>
        </div>

        {sorted.length === 0 ? (
          <div className="filter-group-card" style={{ textAlign: 'center', padding: 24 }}>
            <div style={{ fontSize: 15, fontWeight: 700, color: '#191C20', marginBottom: 6 }}>
              Tidak ada kos yang cocok dengan filter
            </div>
            <div style={{ fontSize: 12.5, color: '#727782', marginBottom: 14 }}>
              Coba reset filter untuk menampilkan semua kos yang tersedia.
            </div>
            <button
              type="button"
              className="btn-primary-pill"
              onClick={onResetFilters}
            >
              Reset Filter
            </button>
          </div>
        ) : (
          sorted.map((kos) => {
            const isFirstSelected =
              isCompareMode && compareSelection[0]?.id === kos.id;
            return (
              <KosCard
                key={kos.id}
                kos={kos}
                compareBadge={isFirstSelected ? 'Kos 1 Dipilih' : null}
                onToggleFavorite={onToggleFavorite}
                onOpenDetail={onOpenDetail}
              />
            );
          })
        )}
      </div>

      <SeekerBottomNav
        activeTab={isCompareMode ? 'seeker-compare' : 'seeker-home'}
        onNavigate={onNavigate}
      />
    </div>
  );
}

export function FilterPage({ isCompareMode = false, initialFilters = null, onBack, onApply }) {
  const [maxPrice, setMaxPrice] = useState(initialFilters?.maxPrice || 'Semua');
  const [kosType, setKosType] = useState(initialFilters?.kosType || 'Semua');
  const [facilities, setFacilities] = useState(initialFilters?.facilities || []);
  const [maxDistance, setMaxDistance] = useState(initialFilters?.maxDistance || 6);

  const toggleFacility = (item) => {
    setFacilities((prev) =>
      prev.includes(item) ? prev.filter((x) => x !== item) : [...prev, item]
    );
  };

  const handleReset = () => {
    setMaxPrice('Semua');
    setKosType('Semua');
    setFacilities([]);
    setMaxDistance(6);
  };

  return (
    <div className="app-page no-nav" style={{ background: '#ffffff' }}>
      <header className="top-app-bar">
        <div>
          <div className="top-bar-title" style={{ fontSize: 20 }}>
            Filter Pencarian
          </div>
          {isCompareMode && (
            <div className="top-bar-subtitle">
              Filter kos yang ingin dibandingkan
            </div>
          )}
        </div>
        <button
          type="button"
          style={{ color: '#2F6EB5', fontSize: 13, fontWeight: 600 }}
          onClick={handleReset}
        >
          Reset
        </button>
      </header>

      <div className="app-body" style={{ gap: 22 }}>
        <div>
          <div className="filter-group-title">Harga maksimum</div>
          <div className="chip-row">
            {['Semua', '< Rp 1jt', 'Rp 1-2jt', '> Rp 2jt'].map((item) => (
              <button
                key={item}
                type="button"
                className={`chip-btn ${maxPrice === item ? 'active' : ''}`}
                onClick={() => setMaxPrice(item)}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        <div>
          <div className="filter-group-title">Tipe Kos</div>
          <div className="chip-row">
            {['Semua', 'Putra', 'Putri', 'Campur'].map((item) => (
              <button
                key={item}
                type="button"
                className={`chip-btn ${kosType === item ? 'active' : ''}`}
                onClick={() => setKosType(item)}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        <div>
          <div className="filter-group-title">Fasilitas utama</div>
          <div className="facility-grid">
            {['WiFi', 'AC', 'KM Dalam', 'Parkir'].map((item) => {
              const active = facilities.includes(item);
              return (
                <button
                  key={item}
                  type="button"
                  className={`facility-toggle-btn ${active ? 'active' : ''}`}
                  onClick={() => toggleFacility(item)}
                >
                  <span style={{ color: '#2F6EB5' }}>{active ? '✓' : '+'}</span>
                  <span>{item}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <div className="filter-group-title">Jarak dari kampus</div>
          <input
            type="range"
            min="1"
            max="6"
            value={maxDistance}
            onChange={(e) => setMaxDistance(Number(e.target.value))}
            style={{ width: '100%', accentColor: '#2F6EB5' }}
          />
          <div style={{ fontSize: 12, color: '#727782', marginTop: 6 }}>
            Maks. {maxDistance} km dari lokasi kampus
          </div>
        </div>

        <div className="dual-btn-row" style={{ marginTop: 18 }}>
          <button type="button" className="btn-outline-pill" onClick={onBack}>
            Batal
          </button>
          <button
            type="button"
            className="btn-primary-pill"
            onClick={() =>
              onApply({ maxPrice, kosType, facilities, maxDistance })
            }
          >
            Terapkan Filter
          </button>
        </div>
      </div>
    </div>
  );
}
