import React, { useEffect, useRef, useState } from 'react';
import FirstLoadingPage from './components/FirstLoadingPage';
import OnboardingPage from './components/OnboardingPage';
import LoginPage from './components/LoginPage';
import RegisterPage from './components/RegisterPage';
import GoogleLoginPage from './components/GoogleLoginPage';
import ForgotPasswordPage from './components/ForgotPasswordPage';
import VerifyCodePage from './components/VerifyCodePage';
import VerifySuccessPage from './components/VerifySuccessPage';
import ResetPasswordPage from './components/ResetPasswordPage';
import PickUserPage from './components/PickUserPage';

import SeekerHomePage from './components/seeker/SeekerHomePage';
import { SearchPage, FilterPage } from './components/seeker/SearchAndFilterPages';
import { CompareKosPage, FavoritePage } from './components/seeker/CompareAndFavoritePages';
import {
  SeekerMessagesPage,
  ChatRoomPage,
  SeekerProfilePage,
  NotificationsPage,
  ActivityPage,
} from './components/seeker/MessagesAndProfilePages';
import { DetailKosPage, BookingFlowPage } from './components/seeker/DetailAndBookingPages';

import {
  OwnerHomePage,
  OwnerKosListPage,
  OwnerKosFormPage,
  OwnerKosSavedPage,
  OwnerBookingRequestsPage,
  OwnerMessagesPage,
  OwnerProfilePage,
  OwnerAvailableRoomsPage,
  OwnerRoomAvailabilityPage,
  OwnerNotificationsPage,
} from './components/owner/OwnerPages';

import { KOS_LIST, OWNER_KOS_LIST } from './data/mockKos';
import {
  authApi,
  clearAuthSession,
  getAuthToken,
  kosApi,
  setAuthSession,
} from './api/client';
import './styles/screens.css';
import './styles/app-screens.css';

export default function App() {
  const [activeScreen, setActiveScreen] = useState('loading');
  const [kosList, setKosList] = useState(KOS_LIST);
  const [selectedKos, setSelectedKos] = useState(KOS_LIST[2]);
  const [isCompareMode, setIsCompareMode] = useState(false);
  const [compareSelection, setCompareSelection] = useState([]);
  const [searchFilters, setSearchFilters] = useState(null);
  const [activeChat, setActiveChat] = useState({
    name: 'Ibu Ratna',
    kosName: 'Kos Melati Putri',
    returnScreen: 'seeker-messages',
  });

  const [ownerKosList, setOwnerKosList] = useState(OWNER_KOS_LIST);
  const [editingOwnerKos, setEditingOwnerKos] = useState(null);
  const [savedOwnerKos, setSavedOwnerKos] = useState(OWNER_KOS_LIST[0]);

  const shellRef = useRef(null);

  useEffect(() => {
    const hash = window.location.hash;
    if (hash && hash.includes('access_token=')) {
      const params = new URLSearchParams(hash.slice(1));
      const accessToken = params.get('access_token');
      const type = params.get('type');
      if (accessToken) {
        setAuthSession({ access_token: accessToken }, null);
        window.history.replaceState(null, '', window.location.pathname);
        if (type === 'recovery') {
          setActiveScreen('reset-password');
        } else {
          setActiveScreen('register-verify-success');
        }
      }
    }
  }, []);

  const navigateTo = (screen) => {
    setActiveScreen(screen);
    if (shellRef.current) {
      shellRef.current.scrollTo({ top: 0, behavior: 'instant' });
    }
  };

  const startCompareFlow = () => {
    setIsCompareMode(true);
    setCompareSelection([]);
    setSearchFilters(null);
    navigateTo('seeker-filter');
  };

  const handleSeekerNavigate = (screen) => {
    if (screen === 'seeker-compare') {
      startCompareFlow();
      return;
    }
    setIsCompareMode(false);
    navigateTo(screen);
  };

  const handleOnboardingNext = (currentStep) => {
    if (currentStep === 0) navigateTo('entrance-2');
    else if (currentStep === 1) navigateTo('entrance-3');
    else navigateTo('login');
  };

  const toggleFavorite = (id) => {
    setKosList((prev) =>
      prev.map((k) => (k.id === id ? { ...k, isFavorite: !k.isFavorite } : k))
    );
    if (selectedKos?.id === id) {
      setSelectedKos((prev) => ({ ...prev, isFavorite: !prev.isFavorite }));
    }
  };

  const openKosDetail = (kos) => {
    setSelectedKos(kos);
    navigateTo('seeker-detail');
  };

  const handleCompareKos = (kos) => {
    if (compareSelection.length === 0) {
      setCompareSelection([kos]);
      navigateTo('seeker-search');
      return;
    }
    if (compareSelection[0]?.id === kos.id) {
      navigateTo('seeker-search');
      return;
    }
    setCompareSelection([compareSelection[0], kos]);
    setIsCompareMode(false);
    navigateTo('seeker-compare');
  };

  const handleSelectRole = async (role, targetScreen) => {
    if (getAuthToken()) {
      try {
        await authApi.setRole(role);
      } catch {
        // Ignore if session expired in demo mode
      }
    }
    navigateTo(targetScreen);
  };

  const handleLogout = () => {
    clearAuthSession();
    navigateTo('login');
  };

  const handleSaveOwnerKos = async (saved) => {
    const originalId = saved.id;
    let persisted = saved;
    if (getAuthToken()) {
      try {
        const numericPrice =
          Number(String(saved.priceValue || '').replace(/\D/g, '')) || 1500000;
        const payload = {
          name: saved.name,
          address: saved.address,
          price: numericPrice,
          type: saved.type || 'Putri',
          facilities: saved.facilities || ['WiFi', 'AC', 'KM Dalam'],
          description: saved.description || '',
          status: saved.status || 'Tersedia',
        };
        const isExistingUuid = /^[0-9a-f-]{36}$/i.test(String(originalId));
        const res = isExistingUuid
          ? await kosApi.update(originalId, payload)
          : await kosApi.create(payload);
        if (res?.data?.id) {
          persisted = { ...saved, id: res.data.id };
        }
      } catch {
        // Keep local UI update if unauthenticated or offline
      }
    }

    setOwnerKosList((prev) => {
      const exists = prev.some((item) => item.id === originalId);
      if (exists) {
        return prev.map((item) => (item.id === originalId ? persisted : item));
      }
      return [persisted, ...prev];
    });
    setSavedOwnerKos(persisted);
    navigateTo('owner-kos-saved');
  };

  const handleDeleteOwnerKos = async (kosId) => {
    if (getAuthToken() && /^[0-9a-f-]{36}$/i.test(String(kosId))) {
      try {
        await kosApi.remove(kosId);
      } catch {
        // Keep local deletion if offline/demo
      }
    }
    setOwnerKosList((prev) => prev.filter((item) => item.id !== kosId));
    navigateTo('owner-kos');
  };

  return (
    <div className="app-viewport-wrapper">
      <main ref={shellRef} className="vertical-web-shell">
        {activeScreen === 'loading' && (
          <FirstLoadingPage onNext={() => navigateTo('entrance-1')} />
        )}
        {activeScreen === 'entrance-1' && (
          <OnboardingPage
            step={0}
            onNext={() => handleOnboardingNext(0)}
            onSkip={() => navigateTo('login')}
          />
        )}
        {activeScreen === 'entrance-2' && (
          <OnboardingPage
            step={1}
            onNext={() => handleOnboardingNext(1)}
            onSkip={() => navigateTo('login')}
          />
        )}
        {activeScreen === 'entrance-3' && (
          <OnboardingPage
            step={2}
            onNext={() => handleOnboardingNext(2)}
            onSkip={() => navigateTo('login')}
          />
        )}
        {activeScreen === 'login' && (
          <LoginPage
            onGoToRegister={() => navigateTo('register')}
            onGoToGoogleLogin={() => navigateTo('google-login')}
            onGoToForgotPassword={() => navigateTo('forgot-password')}
            onLoginSuccess={() => navigateTo('pick-user')}
          />
        )}
        {activeScreen === 'register' && (
          <RegisterPage
            onGoToLogin={() => navigateTo('login')}
            onRegisterSuccess={() => navigateTo('register-verify-code')}
          />
        )}
        {activeScreen === 'register-verify-code' && (
          <VerifyCodePage
            onBack={() => navigateTo('register')}
            onVerified={() => navigateTo('register-verify-success')}
          />
        )}
        {activeScreen === 'register-verify-success' && (
          <VerifySuccessPage
            description="Identitas akun berhasil dikonfirmasi. Silakan lanjut ke Halaman Berikutnya."
            footerNote={null}
            onNext={() => navigateTo('pick-user')}
          />
        )}
        {activeScreen === 'google-login' && (
          <GoogleLoginPage
            onBackToLogin={() => navigateTo('login')}
            onContinue={() => navigateTo('pick-user')}
          />
        )}
        {activeScreen === 'forgot-password' && (
          <ForgotPasswordPage
            onBackToLogin={() => navigateTo('login')}
            onSendCode={() => navigateTo('verify-code')}
          />
        )}
        {activeScreen === 'verify-code' && (
          <VerifyCodePage
            onBack={() => navigateTo('forgot-password')}
            onVerified={() => navigateTo('verify-success')}
          />
        )}
        {activeScreen === 'verify-success' && (
          <VerifySuccessPage
            description="Identitas akun berhasil dikonfirmasi. Silakan lanjut untuk membuat kata sandi baru."
            footerNote="Langkah berikutnya, buat kata sandi baru yang aman."
            onNext={() => navigateTo('reset-password')}
          />
        )}
        {activeScreen === 'reset-password' && (
          <ResetPasswordPage
            onBack={() => navigateTo('verify-code')}
            onComplete={() => navigateTo('pick-user')}
          />
        )}
        {activeScreen === 'pick-user' && (
          <PickUserPage
            onBack={() => navigateTo('login')}
            onSelectPencari={() => handleSelectRole('pencari', 'seeker-home')}
            onSelectPemilik={() => handleSelectRole('pemilik', 'owner-home')}
          />
        )}

        {/* ==================== PENCARI KOS ==================== */}
        {activeScreen === 'seeker-home' && (
          <SeekerHomePage
            kosList={kosList}
            onToggleFavorite={toggleFavorite}
            onOpenDetail={openKosDetail}
            onOpenSearch={() => {
              setIsCompareMode(false);
              navigateTo('seeker-search');
            }}
            onOpenNotifications={() => navigateTo('seeker-notifications')}
            onNavigate={handleSeekerNavigate}
          />
        )}
        {activeScreen === 'seeker-search' && (
          <SearchPage
            kosList={kosList}
            isCompareMode={isCompareMode}
            compareSelection={compareSelection}
            searchFilters={searchFilters}
            onResetFilters={() => setSearchFilters(null)}
            onBack={() =>
              isCompareMode ? navigateTo('seeker-filter') : navigateTo('seeker-home')
            }
            onOpenFilter={() => navigateTo('seeker-filter')}
            onOpenNotifications={() => navigateTo('seeker-notifications')}
            onToggleFavorite={toggleFavorite}
            onOpenDetail={openKosDetail}
            onNavigate={handleSeekerNavigate}
          />
        )}
        {activeScreen === 'seeker-filter' && (
          <FilterPage
            isCompareMode={isCompareMode}
            initialFilters={searchFilters}
            onBack={() => {
              if (isCompareMode) {
                setIsCompareMode(false);
                navigateTo('seeker-home');
              } else {
                navigateTo('seeker-search');
              }
            }}
            onApply={(filters) => {
              setSearchFilters(filters);
              navigateTo('seeker-search');
            }}
          />
        )}
        {activeScreen === 'seeker-compare' && (
          <CompareKosPage
            kosList={kosList}
            compareSelection={compareSelection}
            onBack={startCompareFlow}
            onRestartCompare={startCompareFlow}
            onSelectForBooking={(kos) => {
              setSelectedKos(kos);
              navigateTo('seeker-booking');
            }}
            onNavigate={handleSeekerNavigate}
          />
        )}
        {activeScreen === 'seeker-favorite' && (
          <FavoritePage
            kosList={kosList}
            onBack={() => navigateTo('seeker-home')}
            onToggleFavorite={toggleFavorite}
            onOpenDetail={openKosDetail}
            onNavigate={handleSeekerNavigate}
          />
        )}
        {activeScreen === 'seeker-messages' && (
          <SeekerMessagesPage
            onOpenChat={(conv) => {
              setActiveChat({
                name: conv.name,
                kosName: conv.kosName,
                returnScreen: 'seeker-messages',
              });
              navigateTo('chat-room');
            }}
            onNavigate={handleSeekerNavigate}
          />
        )}
        {activeScreen === 'chat-room' && (
          <ChatRoomPage
            partnerName={activeChat.name}
            kosTitle={activeChat.kosName}
            onBack={() => navigateTo(activeChat.returnScreen)}
            onOpenDetail={() => openKosDetail(kosList[2])}
          />
        )}
        {activeScreen === 'seeker-profile' && (
          <SeekerProfilePage
            favoriteCount={kosList.filter((k) => k.isFavorite).length}
            onNavigate={handleSeekerNavigate}
            onOpenActivity={() => navigateTo('seeker-activity')}
            onOpenNotifications={() => navigateTo('seeker-notifications')}
            onLogout={handleLogout}
          />
        )}
        {activeScreen === 'seeker-notifications' && (
          <NotificationsPage onBack={() => navigateTo('seeker-home')} />
        )}
        {activeScreen === 'seeker-activity' && (
          <ActivityPage onBack={() => navigateTo('seeker-profile')} />
        )}
        {activeScreen === 'seeker-detail' && (
          <DetailKosPage
            kos={selectedKos}
            isCompareMode={isCompareMode}
            compareSelection={compareSelection}
            onBack={() =>
              isCompareMode ? navigateTo('seeker-search') : navigateTo('seeker-home')
            }
            onToggleFavorite={toggleFavorite}
            onCompareKos={handleCompareKos}
            onChat={() => {
              setActiveChat({
                name: 'Ibu Ratna',
                kosName: selectedKos.name,
                returnScreen: 'seeker-detail',
              });
              navigateTo('chat-room');
            }}
            onStartBooking={() => navigateTo('seeker-booking')}
          />
        )}
        {activeScreen === 'seeker-booking' && (
          <BookingFlowPage
            kos={selectedKos}
            onBack={() =>
              compareSelection.length === 2
                ? navigateTo('seeker-compare')
                : navigateTo('seeker-detail')
            }
            onChatOwner={() => {
              setActiveChat({
                name: 'Ibu Ratna',
                kosName: selectedKos.name,
                returnScreen: 'seeker-home',
              });
              navigateTo('chat-room');
            }}
            onViewHistory={() => navigateTo('seeker-activity')}
            onBackHome={() => navigateTo('seeker-home')}
          />
        )}

        {/* ==================== PEMILIK KOS ==================== */}
        {activeScreen === 'owner-home' && (
          <OwnerHomePage
            ownerKosList={ownerKosList}
            onNavigate={navigateTo}
            onOpenBookings={() => navigateTo('owner-bookings')}
            onOpenAvailableRooms={() => navigateTo('owner-available-rooms')}
            onOpenNotifications={() => navigateTo('owner-notifications')}
          />
        )}
        {activeScreen === 'owner-notifications' && (
          <OwnerNotificationsPage onBack={() => navigateTo('owner-home')} />
        )}
        {activeScreen === 'owner-available-rooms' && (
          <OwnerAvailableRoomsPage
            ownerKosList={ownerKosList}
            onBack={() => navigateTo('owner-home')}
            onManageKos={(kos) => {
              setEditingOwnerKos(kos);
              navigateTo('owner-room-availability');
            }}
          />
        )}
        {activeScreen === 'owner-room-availability' && (
          <OwnerRoomAvailabilityPage
            kos={editingOwnerKos}
            onBack={() => navigateTo('owner-available-rooms')}
            onUpdateAvailability={async (updatedKos) => {
              if (getAuthToken() && /^[0-9a-f-]{36}$/i.test(String(updatedKos.id))) {
                try {
                  await kosApi.update(updatedKos.id, {
                    available_rooms: updatedKos.availableRooms,
                    status: updatedKos.status,
                  });
                } catch {
                  // Keep local update if offline/demo
                }
              }
              setOwnerKosList((prev) =>
                prev.map((item) => (item.id === updatedKos.id ? updatedKos : item))
              );
              navigateTo('owner-available-rooms');
            }}
          />
        )}
        {activeScreen === 'owner-kos' && (
          <OwnerKosListPage
            ownerKosList={ownerKosList}
            onBack={() => navigateTo('owner-home')}
            onAddKos={() => {
              setEditingOwnerKos(null);
              navigateTo('owner-kos-form');
            }}
            onEditKos={(kos) => {
              setEditingOwnerKos(kos);
              navigateTo('owner-kos-form');
            }}
            onNavigate={navigateTo}
          />
        )}
        {activeScreen === 'owner-kos-form' && (
          <OwnerKosFormPage
            kos={editingOwnerKos}
            isNew={!editingOwnerKos}
            onBack={() => navigateTo('owner-kos')}
            onSave={handleSaveOwnerKos}
            onDelete={handleDeleteOwnerKos}
          />
        )}
        {activeScreen === 'owner-kos-saved' && (
          <OwnerKosSavedPage
            kos={savedOwnerKos}
            onViewList={() => navigateTo('owner-kos')}
            onBackHome={() => navigateTo('owner-home')}
          />
        )}
        {activeScreen === 'owner-bookings' && (
          <OwnerBookingRequestsPage onBack={() => navigateTo('owner-home')} />
        )}
        {activeScreen === 'owner-messages' && (
          <OwnerMessagesPage
            onBack={() => navigateTo('owner-home')}
            onOpenChat={(conv) => {
              setActiveChat({
                name: conv.name,
                kosName: conv.kosName,
                returnScreen: 'owner-messages',
              });
              navigateTo('chat-room');
            }}
            onNavigate={navigateTo}
          />
        )}
        {activeScreen === 'owner-profile' && (
          <OwnerProfilePage
            propertyCount={ownerKosList.length}
            onBack={() => navigateTo('owner-home')}
            onNavigate={navigateTo}
            onLogout={handleLogout}
          />
        )}
      </main>
    </div>
  );
}
