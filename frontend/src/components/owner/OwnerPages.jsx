import React, { useState } from 'react';
import OwnerBottomNav from './OwnerBottomNav';

export function OwnerHomePage({
  ownerKosList,
  onNavigate,
  onOpenBookings,
  onOpenRolePicker,
}) {
  return (
    <div className="app-page">
      <header className="top-app-bar">
        <div className="top-bar-left">
          <div className="avatar-circle">IR</div>
          <div>
            <div className="top-bar-title">Halo, Ibu Ratna</div>
            <div className="top-bar-subtitle">Dashboard pemilik kos</div>
          </div>
        </div>
        <button
          type="button"
          className="icon-circle-btn"
          onClick={onOpenRolePicker}
          aria-label="Ganti peran"
          title="Ganti peran"
        >
          ↗
        </button>
      </header>

      <div className="app-body">
        <section className="owner-hero-banner">
          <h1 style={{ fontSize: 21, fontWeight: 700, marginBottom: 8 }}>
            Kelola kos lebih mudah
          </h1>
          <p style={{ fontSize: 12.5, lineHeight: '19px', opacity: 0.9 }}>
            Pantau properti, kamar kosong, pesan masuk, dan booking calon penyewa
            dalam satu tempat.
          </p>
        </section>

        <div className="owner-stats-grid">
          <button
            type="button"
            className="owner-stat-card"
            style={{ textAlign: 'left' }}
            onClick={() => onNavigate('owner-kos')}
          >
            <div className="owner-stat-num">{ownerKosList.length}</div>
            <div className="owner-stat-label">Properti aktif</div>
          </button>
          <div className="owner-stat-card">
            <div className="owner-stat-num">12</div>
            <div className="owner-stat-label">Kamar tersedia</div>
          </div>
          <button
            type="button"
            className="owner-stat-card"
            style={{ textAlign: 'left' }}
            onClick={() => onNavigate('owner-messages')}
          >
            <div className="owner-stat-num">8</div>
            <div className="owner-stat-label">Pesan masuk</div>
          </button>
          <button
            type="button"
            className="owner-stat-card"
            style={{ textAlign: 'left' }}
            onClick={onOpenBookings}
          >
            <div className="owner-stat-num">5</div>
            <div className="owner-stat-label">Booking baru</div>
          </button>
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginTop: 4,
          }}
        >
          <span style={{ fontSize: 17, fontWeight: 700, color: '#191C20' }}>
            Ringkasan Hari Ini
          </span>
          <span className="filter-pill-btn" style={{ padding: '4px 12px' }}>
            Aktif
          </span>
        </div>

        <button
          type="button"
          className="compare-mini-card"
          style={{ justifyContent: 'space-between', textAlign: 'left' }}
          onClick={() => onNavigate('owner-kos')}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <img
              src="/images/kos-1.png"
              alt="Kos Melati Putri"
              className="compare-mini-thumb compare-mini-thumb-img"
            />
            <div>
              <div style={{ fontSize: 14.5, fontWeight: 700, color: '#191C20' }}>
                Kos Melati Putri
              </div>
              <div style={{ fontSize: 12, color: '#727782' }}>
                6 kamar tersedia • 3 booking menunggu
              </div>
            </div>
          </div>
          <span
            style={{
              background: '#e6f7ee',
              color: '#1c8554',
              padding: '5px 12px',
              borderRadius: 999,
              fontSize: 11.5,
              fontWeight: 600,
            }}
          >
            Tersedia
          </span>
        </button>

        <button
          type="button"
          className="compare-mini-card"
          style={{ justifyContent: 'space-between', textAlign: 'left' }}
          onClick={onOpenBookings}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div className="avatar-circle">AD</div>
            <div>
              <div style={{ fontSize: 14.5, fontWeight: 700, color: '#191C20' }}>
                Andi Pratama
              </div>
              <div style={{ fontSize: 12, color: '#727782' }}>
                Menanyakan kamar AC dan biaya deposit.
              </div>
            </div>
          </div>
          <span
            style={{
              background: '#fef3c7',
              color: '#b45309',
              padding: '5px 12px',
              borderRadius: 999,
              fontSize: 11.5,
              fontWeight: 600,
            }}
          >
            Baru
          </span>
        </button>
      </div>

      <OwnerBottomNav activeTab="owner-home" onNavigate={onNavigate} />
    </div>
  );
}

export function OwnerKosListPage({
  ownerKosList,
  onBack,
  onAddKos,
  onEditKos,
  onNavigate,
}) {
  const [filter, setFilter] = useState('Semua');

  const filtered = ownerKosList.filter((k) =>
    filter === 'Semua' ? true : k.status === filter
  );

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
            <div className="top-bar-title">Kelola Kos</div>
            <div className="top-bar-subtitle">Daftar properti milik Anda</div>
          </div>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <button
            type="button"
            className="filter-pill-btn"
            onClick={() => onEditKos(ownerKosList[0])}
          >
            edit
          </button>
          <button
            type="button"
            className="icon-circle-btn"
            onClick={onAddKos}
            aria-label="Tambah kos"
          >
            +
          </button>
        </div>
      </header>

      <div className="app-body">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h1 style={{ fontSize: 22, fontWeight: 700, color: '#191C20' }}>
            Properti Saya
          </h1>
          <span className="filter-pill-btn">{ownerKosList.length} kos</span>
        </div>

        <div className="chip-row">
          {['Semua', 'Tersedia', 'Penuh'].map((chip) => (
            <button
              key={chip}
              type="button"
              className={`chip-btn ${filter === chip ? 'active' : ''}`}
              onClick={() => setFilter(chip)}
            >
              {chip}
            </button>
          ))}
        </div>

        {filtered.map((kos) => (
          <button
            key={kos.id}
            type="button"
            className="compare-mini-card"
            style={{ justifyContent: 'space-between', textAlign: 'left' }}
            onClick={() => onEditKos(kos)}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <img
                src={kos.image || '/images/kos-1.png'}
                alt={kos.name}
                className="compare-mini-thumb compare-mini-thumb-img"
              />
              <div>
                <div style={{ fontSize: 15, fontWeight: 700, color: '#191C20' }}>
                  {kos.name}
                </div>
                <div style={{ fontSize: 12, color: '#727782', margin: '2px 0' }}>
                  {kos.address.split(',')[0]} • {kos.priceText}
                </div>
                <div style={{ fontSize: 12, color: '#727782' }}>{kos.roomsText}</div>
              </div>
            </div>
            <span
              style={{
                background: kos.status === 'Tersedia' ? '#e6f7ee' : '#fdecec',
                color: kos.status === 'Tersedia' ? '#1c8554' : '#b42318',
                padding: '5px 12px',
                borderRadius: 999,
                fontSize: 11.5,
                fontWeight: 600,
                flexShrink: 0,
              }}
            >
              {kos.status}
            </span>
          </button>
        ))}
      </div>

      <OwnerBottomNav activeTab="owner-kos" onNavigate={onNavigate} />
    </div>
  );
}

export function OwnerKosFormPage({ kos, isNew, onBack, onSave }) {
  const [name, setName] = useState(kos?.name || '');
  const [priceValue, setPriceValue] = useState(kos?.priceValue || 'Rp 1.500.000 / bulan');
  const [description, setDescription] = useState(
    kos?.description ||
      'Kos nyaman dekat kampus, fasilitas lengkap, lingkungan aman, dan cocok untuk mahasiswa.'
  );
  const [status, setStatus] = useState(kos?.status || 'Tersedia');

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({
      id: kos?.id || `kos-${Date.now()}`,
      name: name.trim() || 'Kos Melati Putri',
      address: kos?.address || 'Jl. Kampus No. 12, Purwokerto',
      priceText: priceValue.replace(' / bulan', '/bln'),
      priceValue,
      roomsText: kos?.roomsText || '6 dari 14 kamar kosong',
      shortRooms: kos?.shortRooms || '6/14 kosong',
      type: kos?.type || 'Putri',
      status,
      description,
      facilities: kos?.facilities || ['WiFi', 'AC', 'KM Dalam'],
    });
  };

  return (
    <div className="app-page no-nav">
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
              {isNew ? 'Tambah Data Kos' : 'Edit Data Kos'}
            </div>
            <div className="top-bar-subtitle">Perbarui informasi properti</div>
          </div>
        </div>
      </header>

      <form className="app-body" onSubmit={handleSubmit}>
        <div
          style={{
            border: '1.5px dashed #b9d2f2',
            background: '#eaf1fb',
            borderRadius: 22,
            padding: '28px 16px',
            textAlign: 'center',
          }}
        >
          <div style={{ fontSize: 15, fontWeight: 700, color: '#2F6EB5', marginBottom: 4 }}>
            Foto utama kos
          </div>
          <div style={{ fontSize: 12, color: '#727782' }}>
            Ketuk untuk mengganti foto
          </div>
        </div>

        <div className="fp-card" style={{ gap: 16 }}>
          <div>
            <div className="login-field-label" style={{ marginBottom: 6 }}>
              Nama Kos
            </div>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Contoh: Kos Melati Putri"
              className="login-input-wrap"
              style={{ padding: '0 16px' }}
            />
          </div>

          <div>
            <div className="login-field-label" style={{ marginBottom: 6 }}>
              Harga
            </div>
            <input
              type="text"
              value={priceValue}
              onChange={(e) => setPriceValue(e.target.value)}
              className="login-input-wrap"
              style={{ padding: '0 16px' }}
            />
          </div>

          <div>
            <div className="login-field-label" style={{ marginBottom: 6 }}>
              Deskripsi Kos
            </div>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={3}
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

          <div>
            <div className="login-field-label" style={{ marginBottom: 8 }}>
              Status
            </div>
            <div className="chip-row">
              {['Tersedia', 'Penuh'].map((st) => (
                <button
                  key={st}
                  type="button"
                  className={`chip-btn ${status === st ? 'active' : ''}`}
                  onClick={() => setStatus(st)}
                >
                  {st}
                </button>
              ))}
            </div>
          </div>

          <button type="submit" className="login-primary-btn">
            Simpan Perubahan
          </button>
        </div>
      </form>
    </div>
  );
}

export function OwnerKosSavedPage({ kos, onViewList, onBackHome }) {
  return (
    <div className="app-page no-nav">
      <header className="top-app-bar">
        <div className="top-bar-left">
          <button
            type="button"
            className="icon-circle-btn"
            onClick={onViewList}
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
            <div className="top-bar-title">Konfirmasi</div>
            <div className="top-bar-subtitle">Status penyimpanan properti</div>
          </div>
        </div>
      </header>

      <div className="app-body" style={{ alignItems: 'center', textAlign: 'center' }}>
        <div
          className="fp-success-ring"
          style={{ width: 92, height: 92, marginTop: 12, marginBottom: 4 }}
        >
          <div
            className="fp-success-circle"
            style={{ width: 64, height: 64, fontSize: 28, color: '#ffffff' }}
          >
            ✓
          </div>
        </div>

        <h2 style={{ fontSize: 24, fontWeight: 700, color: '#191C20' }}>
          Data Kos Berhasil Disimpan
        </h2>
        <p style={{ fontSize: 13, color: '#727782', lineHeight: '20px', maxWidth: 320 }}>
          Properti {kos.name} kini telah tersimpan dan siap dilihat oleh calon penyewa.
        </p>

        <div className="fp-card" style={{ textAlign: 'left', gap: 14 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <div style={{ fontSize: 16, fontWeight: 700 }}>{kos.name}</div>
              <div style={{ fontSize: 12, color: '#727782' }}>{kos.address}</div>
            </div>
            <span
              style={{
                background: '#e6f7ee',
                color: '#1c8554',
                padding: '5px 12px',
                borderRadius: 999,
                fontSize: 11.5,
                fontWeight: 600,
              }}
            >
              {kos.status}
            </span>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: 12,
              borderTop: '1px solid #eef0f6',
              paddingTop: 12,
            }}
          >
            <div>
              <div style={{ fontSize: 11.5, color: '#727782' }}>Harga per Bulan</div>
              <div style={{ fontSize: 15, fontWeight: 700 }}>{kos.priceText}</div>
            </div>
            <div>
              <div style={{ fontSize: 11.5, color: '#727782' }}>Tipe & Ketersediaan</div>
              <div style={{ fontSize: 14, fontWeight: 700 }}>
                {kos.type} • {kos.shortRooms}
              </div>
            </div>
          </div>

          <div className="chip-row">
            {kos.facilities.map((f) => (
              <span
                key={f}
                style={{
                  background: '#eaf1fb',
                  color: '#2F6EB5',
                  padding: '5px 12px',
                  borderRadius: 999,
                  fontSize: 12,
                  fontWeight: 600,
                }}
              >
                {f}
              </span>
            ))}
          </div>
        </div>

        <button type="button" className="login-primary-btn" onClick={onViewList}>
          Lihat Daftar Kos
        </button>
        <button
          type="button"
          className="btn-outline-pill"
          style={{ width: '100%', flex: 'none' }}
          onClick={onBackHome}
        >
          Kembali ke Beranda
        </button>
      </div>
    </div>
  );
}

export function OwnerBookingRequestsPage({ onBack }) {
  const [tab, setTab] = useState('Menunggu');
  const [requests, setRequests] = useState([
    {
      id: 1,
      initials: 'AD',
      name: 'Andi Pratama',
      info: 'Kos Melati Putri • Mulai 12 Juni 2026',
      dp: 'DP Rp 500.000',
      status: 'Menunggu',
    },
    {
      id: 2,
      initials: 'SR',
      name: 'Sari Dewi',
      info: 'Kos Griya Amanah • Mulai 18 Juni 2026',
      dp: 'DP Rp 300.000',
      status: 'Menunggu',
    },
  ]);

  const updateStatus = (id, nextStatus) => {
    setRequests((prev) =>
      prev.map((r) => (r.id === id ? { ...r, status: nextStatus } : r))
    );
  };

  const visible = requests.filter((r) => r.status === tab);

  return (
    <div className="app-page no-nav">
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
            <div className="top-bar-title">Permintaan Booking</div>
            <div className="top-bar-subtitle">Konfirmasi calon penyewa</div>
          </div>
        </div>
      </header>

      <div className="app-body">
        <div className="chip-row">
          {['Menunggu', 'Diterima', 'Ditolak'].map((t) => (
            <button
              key={t}
              type="button"
              className={`chip-btn ${tab === t ? 'active' : ''}`}
              onClick={() => setTab(t)}
            >
              {t}
            </button>
          ))}
        </div>

        {visible.length === 0 ? (
          <p style={{ textAlign: 'center', color: '#727782', fontSize: 13, marginTop: 24 }}>
            Belum ada permintaan dengan status {tab}.
          </p>
        ) : (
          visible.map((req) => (
            <div key={req.id} className="kos-card">
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <div className="avatar-circle">{req.initials}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 15, fontWeight: 700 }}>{req.name}</div>
                  <div style={{ fontSize: 12, color: '#727782' }}>{req.info}</div>
                  <div style={{ fontSize: 12.5, fontWeight: 600, color: '#424751', marginTop: 2 }}>
                    {req.dp}
                  </div>
                </div>
                <span
                  style={{
                    background:
                      req.status === 'Diterima'
                        ? '#e6f7ee'
                        : req.status === 'Ditolak'
                        ? '#fdecec'
                        : '#fef3c7',
                    color:
                      req.status === 'Diterima'
                        ? '#1c8554'
                        : req.status === 'Ditolak'
                        ? '#b42318'
                        : '#b45309',
                    padding: '5px 12px',
                    borderRadius: 999,
                    fontSize: 11.5,
                    fontWeight: 600,
                  }}
                >
                  {req.status}
                </span>
              </div>

              {req.status === 'Menunggu' && (
                <div className="dual-btn-row">
                  <button
                    type="button"
                    className="btn-outline-pill"
                    style={{ height: 40, color: '#b42318', borderColor: '#f3d0d0' }}
                    onClick={() => updateStatus(req.id, 'Ditolak')}
                  >
                    Tolak
                  </button>
                  <button
                    type="button"
                    className="btn-primary-pill"
                    style={{ height: 40 }}
                    onClick={() => updateStatus(req.id, 'Diterima')}
                  >
                    Terima
                  </button>
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export function OwnerMessagesPage({ onBack, onOpenChat, onNavigate }) {
  const [tab, setTab] = useState('Semua');

  const chats = [
    {
      id: 'andi',
      initials: 'AD',
      name: 'Andi Pratama',
      preview: 'Apakah kamar AC masih tersedia?',
      badge: '2',
      badgeBg: '#fef3c7',
      badgeFg: '#b45309',
    },
    {
      id: 'sari',
      initials: 'SR',
      name: 'Sari Dewi',
      preview: 'Bisa survey hari Sabtu sore?',
      badge: 'Baru',
      badgeBg: '#eaf1fb',
      badgeFg: '#2F6EB5',
    },
    {
      id: 'bayu',
      initials: 'BY',
      name: 'Bayu Saputra',
      preview: 'Terima kasih, saya lanjut booking.',
      badge: 'Dibaca',
      badgeBg: '#f1f3f8',
      badgeFg: '#727782',
    },
  ];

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
            <div className="top-bar-title">Pesan Masuk</div>
            <div className="top-bar-subtitle">Chat calon penyewa</div>
          </div>
        </div>
      </header>

      <div className="app-body">
        <div className="chip-row">
          {['Semua', 'Belum Dibaca', 'Booking'].map((t) => (
            <button
              key={t}
              type="button"
              className={`chip-btn ${tab === t ? 'active' : ''}`}
              onClick={() => setTab(t)}
            >
              {t}
            </button>
          ))}
        </div>

        {chats.map((c) => (
          <button
            key={c.id}
            type="button"
            className="chat-list-card"
            onClick={() => onOpenChat({ name: c.name, kosName: 'Kos Melati Putri' })}
          >
            <div className="avatar-circle">{c.initials}</div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 15, fontWeight: 700, color: '#191C20' }}>
                {c.name}
              </div>
              <div style={{ fontSize: 12.5, color: '#727782' }}>{c.preview}</div>
            </div>
            <span
              style={{
                background: c.badgeBg,
                color: c.badgeFg,
                padding: '4px 10px',
                borderRadius: 999,
                fontSize: 11.5,
                fontWeight: 600,
              }}
            >
              {c.badge}
            </span>
          </button>
        ))}
      </div>

      <OwnerBottomNav activeTab="owner-messages" onNavigate={onNavigate} />
    </div>
  );
}

export function OwnerProfilePage({
  propertyCount,
  onBack,
  onNavigate,
  onLogout,
}) {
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
            <div className="top-bar-title">Profil Pemilik</div>
            <div className="top-bar-subtitle">Data akun pemilik kos</div>
          </div>
        </div>
      </header>

      <div className="app-body">
        <div className="fp-success-card" style={{ marginTop: 0, padding: '28px 20px' }}>
          <div
            className="avatar-circle"
            style={{ width: 68, height: 68, fontSize: 22, marginBottom: 14 }}
          >
            IR
          </div>
          <div style={{ fontSize: 21, fontWeight: 700, color: '#191C20' }}>
            Ibu Ratna Sari
          </div>
          <div style={{ fontSize: 13, color: '#727782', margin: '4px 0 12px' }}>
            ratna.owner@gmail.com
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
            Pemilik Terverifikasi
          </span>
        </div>

        <div className="owner-stats-grid">
          <div className="owner-stat-card">
            <div className="owner-stat-num">{propertyCount}</div>
            <div className="owner-stat-label">Properti</div>
          </div>
          <div className="owner-stat-card">
            <div className="owner-stat-num">4.8</div>
            <div className="owner-stat-label">Rating</div>
          </div>
        </div>

        <div className="profile-menu-card">
          <div className="profile-menu-item">
            <div className="avatar-circle">✎</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 14, fontWeight: 700 }}>Edit Profil</div>
              <div style={{ fontSize: 12, color: '#727782' }}>
                Ubah nama, email, dan nomor HP
              </div>
            </div>
            <span style={{ color: '#727782' }}>›</span>
          </div>
          <div className="profile-menu-item">
            <div className="avatar-circle">✓</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 14, fontWeight: 700 }}>Verifikasi Identitas</div>
              <div style={{ fontSize: 12, color: '#727782' }}>
                Tingkatkan kepercayaan penyewa
              </div>
            </div>
            <span style={{ color: '#727782' }}>›</span>
          </div>
        </div>

        <button type="button" className="logout-btn" onClick={onLogout}>
          Keluar dari Akun
        </button>
      </div>

      <OwnerBottomNav activeTab="owner-profile" onNavigate={onNavigate} />
    </div>
  );
}
