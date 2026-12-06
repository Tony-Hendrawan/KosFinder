import React from 'react';

const TABS = [
  { id: 'seeker-home', label: 'BERANDA' },
  { id: 'seeker-compare', label: 'COMPARE' },
  { id: 'seeker-favorite', label: 'FAVORIT' },
  { id: 'seeker-messages', label: 'PESAN' },
  { id: 'seeker-profile', label: 'PROFIL' },
];

function TabIcon({ id, active }) {
  const color = active ? '#FFFFFF' : '#191C20';
  if (id === 'seeker-home') {
    return (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
        <path
          d="M3 10.5L12 3L21 10.5V20C21 20.55 20.55 21 20 21H15V14H9V21H4C3.45 21 3 20.55 3 20V10.5Z"
          fill={active ? '#FFFFFF' : '#191C20'}
        />
      </svg>
    );
  }
  if (id === 'seeker-compare') {
    return (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
        <circle cx="11" cy="11" r="6.5" stroke={color} strokeWidth="2" />
        <path d="M16 16L20 20" stroke={color} strokeWidth="2" strokeLinecap="round" />
      </svg>
    );
  }
  if (id === 'seeker-favorite') {
    return (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
        <path
          d="M12 20.5L10.55 19.18C5.4 14.51 2 11.43 2 7.65C2 4.57 4.42 2.15 7.5 2.15C9.24 2.15 10.91 2.96 12 4.24C13.09 2.96 14.76 2.15 16.5 2.15C19.58 2.15 22 4.57 22 7.65C22 11.43 18.6 14.51 13.45 19.18L12 20.5Z"
          stroke={color}
          strokeWidth="1.9"
          fill="none"
        />
      </svg>
    );
  }
  if (id === 'seeker-messages') {
    return (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
        <path
          d="M4 5H20V17H7L4 20V5Z"
          stroke={color}
          strokeWidth="1.9"
          strokeLinejoin="round"
        />
        <path d="M8 9H16M8 13H13" stroke={color} strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    );
  }
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="8" r="3.5" stroke={color} strokeWidth="1.9" />
      <path
        d="M5 20C5 16.69 8.13 14 12 14C15.87 14 19 16.69 19 20"
        stroke={color}
        strokeWidth="1.9"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function SeekerBottomNav({ activeTab, onNavigate }) {
  return (
    <div className="floating-bottom-nav-wrap">
      <nav className="floating-bottom-nav" aria-label="Navigasi Pencari Kos">
        {TABS.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              className={`nav-tab-btn ${isActive ? 'active' : ''}`}
              onClick={() => onNavigate(tab.id)}
            >
              <TabIcon id={tab.id} active={isActive} />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}
