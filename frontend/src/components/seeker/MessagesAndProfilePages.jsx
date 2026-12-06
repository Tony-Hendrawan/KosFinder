import React, { useState } from 'react';
import SeekerBottomNav from './SeekerBottomNav';

const INITIAL_CONVERSATIONS = [
  {
    id: 'ibu-ratna',
    initials: 'IR',
    name: 'Ibu Ratna',
    kosName: 'Kos Melati Putri',
    time: '14:20',
    unread: 1,
    preview: 'Iya mas, kamar no 4 masih kosong. Besok bisa cek jam 10 pagi.',
  },
  {
    id: 'pak-budi',
    initials: 'PB',
    name: 'Pak Budi',
    kosName: 'Kos Griya Asri',
    time: 'Kemarin',
    unread: 0,
    preview: 'Baik, silakan survei sore ini ya.',
  },
];

export function SeekerMessagesPage({ onOpenChat, onNavigate }) {
  return (
    <div className="app-page">
      <header className="top-app-bar">
        <div>
          <div className="top-bar-title" style={{ fontSize: 22 }}>Pesan</div>
          <div className="top-bar-subtitle">Terhubung dengan pemilik kos</div>
        </div>
      </header>

      <div className="app-body">
        <div style={{ fontSize: 12.5, color: '#727782' }}>
          {INITIAL_CONVERSATIONS.length} percakapan
        </div>

        {INITIAL_CONVERSATIONS.map((conv) => (
          <button
            key={conv.id}
            type="button"
            className="chat-list-card"
            onClick={() => onOpenChat(conv)}
          >
            <div className="avatar-circle" style={{ width: 46, height: 46 }}>
              {conv.initials}
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}
              >
                <span style={{ fontSize: 15, fontWeight: 700, color: '#191C20' }}>
                  {conv.name}
                </span>
                <span
                  style={{
                    fontSize: 11.5,
                    color: conv.unread ? '#2F6EB5' : '#727782',
                    fontWeight: conv.unread ? 600 : 400,
                  }}
                >
                  {conv.time}
                </span>
              </div>
              <div
                style={{
                  fontSize: 12.5,
                  fontWeight: 600,
                  color: '#2F6EB5',
                  margin: '2px 0 4px',
                }}
              >
                {conv.kosName}
              </div>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: 8,
                }}
              >
                <span style={{ fontSize: 12.5, color: '#424751' }}>
                  {conv.preview}
                </span>
                {conv.unread > 0 && (
                  <span className="unread-badge">{conv.unread}</span>
                )}
              </div>
            </div>
          </button>
        ))}

        <p style={{ textAlign: 'center', fontSize: 12.5, color: '#727782', marginTop: 28 }}>
          Pilih percakapan untuk melanjutkan pesan.
        </p>
      </div>

      <SeekerBottomNav activeTab="seeker-messages" onNavigate={onNavigate} />
    </div>
  );
}

export function ChatRoomPage({ partnerName = 'Ibu Ratna', kosTitle = 'Kos Melati Putri', onBack, onOpenDetail }) {
  const [messages, setMessages] = useState([
    {
      id: 1,
      from: 'in',
      text: 'Halo mas, kemarin cari info kamar kos Melati ya?',
      time: '14:15',
    },
    {
      id: 2,
      from: 'out',
      text: 'Iya bu, apakah besok bisa saya lihat lokasinya untuk kamar no 4?',
      time: '14:18',
    },
    {
      id: 3,
      from: 'in',
      text: 'Iya mas, kamar no 4 masih kosong. Besok bisa cek jam 10 pagi.',
      time: '14:20',
    },
  ]);
  const [draft, setDraft] = useState('');

  const sendText = (text) => {
    const clean = text.trim();
    if (!clean) return;
    setMessages((prev) => [
      ...prev,
      { id: Date.now(), from: 'out', text: clean, time: 'Baru saja' },
    ]);
    setDraft('');
  };

  return (
    <div className="chat-room-wrap">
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
          <div className="avatar-circle">
            {partnerName
              .split(' ')
              .map((w) => w[0])
              .join('')
              .slice(0, 2)}
          </div>
          <div>
            <div className="top-bar-title">{partnerName}</div>
            <div className="top-bar-subtitle" style={{ color: '#2F6EB5' }}>
              Pemilik Kos • Online
            </div>
          </div>
        </div>
      </header>

      <div style={{ padding: '14px 20px 0' }}>
        <div className="compare-mini-card" style={{ justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div className="avatar-circle" style={{ borderRadius: 14 }}>🏠</div>
            <div>
              <div style={{ fontSize: 14, fontWeight: 700, color: '#191C20' }}>
                {kosTitle}
              </div>
              <div style={{ fontSize: 12, color: '#727782' }}>
                Jl. Kampus No. 12 • 1 kamar tersedia
              </div>
              <div style={{ fontSize: 13, fontWeight: 700, color: '#2F6EB5' }}>
                Rp 850rb/bln
              </div>
            </div>
          </div>
          {onOpenDetail && (
            <button
              type="button"
              className="filter-pill-btn"
              onClick={onOpenDetail}
            >
              Detail
            </button>
          )}
        </div>
      </div>

      <div className="chat-messages-area">
        <div style={{ textAlign: 'center', margin: '4px 0' }}>
          <span
            style={{
              background: '#e5e9f2',
              padding: '4px 12px',
              borderRadius: 999,
              fontSize: 11,
              color: '#424751',
            }}
          >
            Hari Ini
          </span>
        </div>

        {messages.map((m) => (
          <div
            key={m.id}
            className={`chat-bubble ${m.from === 'out' ? 'outgoing' : 'incoming'}`}
          >
            <div>{m.text}</div>
            <div className="chat-time">{m.time}</div>
          </div>
        ))}
      </div>

      <div style={{ padding: '0 20px 10px' }}>
        <div style={{ fontSize: 11.5, color: '#727782', marginBottom: 8 }}>
          Balasan cepat
        </div>
        <div className="chip-row">
          {['Besok jam 10', 'Minta lokasi', 'Booking dulu'].map((quick) => (
            <button
              key={quick}
              type="button"
              className="chip-btn"
              onClick={() => sendText(quick)}
            >
              {quick}
            </button>
          ))}
        </div>
      </div>

      <form
        className="chat-input-bar"
        onSubmit={(e) => {
          e.preventDefault();
          sendText(draft);
        }}
      >
        <input
          type="text"
          className="chat-text-input"
          placeholder="Ketik pesan..."
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
        />
        <button type="submit" className="chat-send-btn" aria-label="Kirim pesan">
          ➤
        </button>
      </form>
    </div>
  );
}

export function SeekerProfilePage({
  favoriteCount,
  onNavigate,
  onOpenActivity,
  onOpenNotifications,
  onLogout,
}) {
  return (
    <div className="app-page">
      <header className="top-app-bar">
        <div className="top-bar-left">
          <button
            type="button"
            className="icon-circle-btn"
            onClick={() => onNavigate('seeker-home')}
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
            <div className="top-bar-title">Profil</div>
            <div className="top-bar-subtitle">Kelola akun pencari kos</div>
          </div>
        </div>
      </header>

      <div className="app-body">
        <section className="profile-hero-card">
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <div
              className="avatar-circle"
              style={{ width: 60, height: 60, fontSize: 20, background: '#FFFFFF' }}
            >
              JD
            </div>
            <div>
              <div style={{ fontSize: 20, fontWeight: 700 }}>John Doe</div>
              <div style={{ fontSize: 13, opacity: 0.85 }}>john.doe@gmail.com</div>
            </div>
          </div>

          <div className="profile-stats-row">
            <div className="profile-stat-box">
              <div style={{ fontSize: 18, fontWeight: 700 }}>{favoriteCount}</div>
              <div style={{ fontSize: 11, opacity: 0.85 }}>Favorit</div>
            </div>
            <div className="profile-stat-box">
              <div style={{ fontSize: 18, fontWeight: 700 }}>2</div>
              <div style={{ fontSize: 11, opacity: 0.85 }}>Chat</div>
            </div>
            <div className="profile-stat-box">
              <div style={{ fontSize: 18, fontWeight: 700 }}>1</div>
              <div style={{ fontSize: 11, opacity: 0.85 }}>Booking</div>
            </div>
          </div>
        </section>

        <div style={{ fontSize: 17, fontWeight: 700, color: '#191C20' }}>
          Pengaturan Akun
        </div>

        <div className="profile-menu-card">
          <button
            type="button"
            className="profile-menu-item"
            onClick={() => onNavigate('seeker-favorite')}
          >
            <div className="avatar-circle">♡</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 14, fontWeight: 700 }}>Kos Favorit</div>
              <div style={{ fontSize: 12, color: '#727782' }}>
                Lihat semua kos yang disimpan
              </div>
            </div>
            <span style={{ color: '#727782' }}>›</span>
          </button>

          <button
            type="button"
            className="profile-menu-item"
            onClick={onOpenActivity}
          >
            <div className="avatar-circle">🏠</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 14, fontWeight: 700 }}>Riwayat Booking</div>
              <div style={{ fontSize: 12, color: '#727782' }}>
                Pantau pengajuan booking kos
              </div>
            </div>
            <span style={{ color: '#727782' }}>›</span>
          </button>

          <button
            type="button"
            className="profile-menu-item"
            onClick={onOpenNotifications}
          >
            <div className="avatar-circle">🔔</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 14, fontWeight: 700 }}>Notifikasi</div>
              <div style={{ fontSize: 12, color: '#727782' }}>
                Atur informasi chat dan booking
              </div>
            </div>
            <span style={{ color: '#727782' }}>›</span>
          </button>
        </div>

        <button type="button" className="logout-btn" onClick={onLogout}>
          Keluar dari Akun
        </button>
      </div>

      <SeekerBottomNav activeTab="seeker-profile" onNavigate={onNavigate} />
    </div>
  );
}

export function NotificationsPage({ onBack }) {
  const [readAll, setReadAll] = useState(false);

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
            <div className="top-bar-title">Notifikasi</div>
            <div className="top-bar-subtitle">Kabar terbaru pemesanan kosmu</div>
          </div>
        </div>
      </header>

      <div className="app-body">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontSize: 14, fontWeight: 700 }}>Hari ini</span>
          <button
            type="button"
            style={{ color: '#2F6EB5', fontSize: 12.5, fontWeight: 600 }}
            onClick={() => setReadAll(true)}
          >
            Tandai semua dibaca
          </button>
        </div>

        {[
          {
            title: 'Pemesanan dikonfirmasi',
            body: 'Kamar A-12 di Kos Melati sudah siap. Lihat detail dan panduan check-in.',
            meta: '09.42 • Pemesanan',
          },
          {
            title: 'Pembayaran berhasil',
            body: 'Pembayaran Kos Melati telah diterima. Bukti pembayaran tersedia di pesanan.',
            meta: '09.40 • Pembayaran',
          },
        ].map((item) => (
          <div
            key={item.title}
            className="compare-mini-card"
            style={{
              background: readAll ? '#ffffff' : '#f1f6fd',
              alignItems: 'flex-start',
            }}
          >
            <div
              className="avatar-circle"
              style={{ background: '#e6f7ee', color: '#1ea866' }}
            >
              ✓
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 14, fontWeight: 700, color: '#191C20' }}>
                {item.title}
              </div>
              <div style={{ fontSize: 12.5, color: '#424751', margin: '3px 0' }}>
                {item.body}
              </div>
              <div style={{ fontSize: 11, color: '#727782' }}>{item.meta}</div>
            </div>
            {!readAll && (
              <span
                style={{
                  width: 8,
                  height: 8,
                  borderRadius: 999,
                  background: '#2F6EB5',
                  marginTop: 6,
                }}
              />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export function ActivityPage({ onBack }) {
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
            <div className="top-bar-title">Aktivitas</div>
            <div className="top-bar-subtitle">Riwayat booking & transaksi</div>
          </div>
        </div>
      </header>

      <div className="app-body">
        <div className="profile-menu-card">
          {[
            {
              title: 'Booking Berhasil',
              sub: 'Kos Exclusive Purwokerto • 12 Juni 2026',
              badge: 'Aktif',
              bg: '#e6f7ee',
              fg: '#1c8554',
            },
            {
              title: 'Pembayaran DP',
              sub: 'Virtual Account BCA • Rp 500.000',
              badge: 'Berhasil',
              bg: '#e6f7ee',
              fg: '#1c8554',
            },
            {
              title: 'Booking Dibatalkan',
              sub: 'Kos Putra Seturan Asri • 28 Mei 2026',
              badge: 'Batal',
              bg: '#fdecec',
              fg: '#b42318',
            },
          ].map((row) => (
            <div key={row.title} className="profile-menu-item">
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 14, fontWeight: 700 }}>{row.title}</div>
                <div style={{ fontSize: 12, color: '#727782' }}>{row.sub}</div>
              </div>
              <span
                style={{
                  background: row.bg,
                  color: row.fg,
                  padding: '5px 12px',
                  borderRadius: 999,
                  fontSize: 11.5,
                  fontWeight: 600,
                }}
              >
                {row.badge}
              </span>
            </div>
          ))}
        </div>

        <div style={{ fontSize: 17, fontWeight: 700, marginTop: 6 }}>
          Transaksi Terbaru
        </div>

        <div className="compare-mini-card">
          <div className="avatar-circle" style={{ borderRadius: 14 }}>🏠</div>
          <div>
            <div style={{ fontSize: 14.5, fontWeight: 700 }}>
              Kos Exclusive Purwokerto
            </div>
            <div style={{ fontSize: 12, color: '#727782', margin: '2px 0' }}>
              DP berhasil • Menunggu konfirmasi pemilik
            </div>
            <div style={{ fontSize: 14, fontWeight: 700, color: '#2F6EB5' }}>
              Rp 500.000
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
