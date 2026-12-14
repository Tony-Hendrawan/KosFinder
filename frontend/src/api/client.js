function normalizeApiBase(raw) {
  let url = (raw || 'http://localhost:5000/api').trim().replace(/\/+$/, '');
  if (!/^https?:\/\//i.test(url)) {
    url = `https://${url}`;
  }
  if (!url.endsWith('/api')) {
    url = `${url}/api`;
  }
  return url;
}

const API_BASE = normalizeApiBase(import.meta.env.VITE_API_URL);

const TOKEN_KEY = 'kosfinder_access_token';
const USER_KEY = 'kosfinder_user';

export function getAuthToken() {
  return localStorage.getItem(TOKEN_KEY);
}

export function setAuthSession(session, profile) {
  if (session?.access_token) {
    localStorage.setItem(TOKEN_KEY, session.access_token);
  }
  if (profile) {
    localStorage.setItem(USER_KEY, JSON.stringify(profile));
  }
}

export function clearAuthSession() {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(USER_KEY);
}

export async function apiRequest(path, options = {}) {
  const token = getAuthToken();
  const headers = {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...(options.headers || {}),
  };

  const response = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers,
  });

  const payload = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(payload.error || 'Permintaan ke server gagal.');
  }
  return payload;
}

export const authApi = {
  register: (body) =>
    apiRequest('/auth/register', { method: 'POST', body: JSON.stringify(body) }),
  login: (body) =>
    apiRequest('/auth/login', { method: 'POST', body: JSON.stringify(body) }),
  forgotPassword: (email) =>
    apiRequest('/auth/forgot-password', {
      method: 'POST',
      body: JSON.stringify({ email }),
    }),
  verifyOtp: (body) =>
    apiRequest('/auth/verify-otp', { method: 'POST', body: JSON.stringify(body) }),
  resetPassword: (password) =>
    apiRequest('/auth/reset-password', {
      method: 'POST',
      body: JSON.stringify({ password }),
    }),
  setRole: (role) =>
    apiRequest('/auth/role', { method: 'PATCH', body: JSON.stringify({ role }) }),
  me: () => apiRequest('/auth/me'),
};

export const kosApi = {
  list: (params = '') => apiRequest(`/kos${params}`),
  listMine: () => apiRequest('/kos/owner/mine'),
  create: (body) =>
    apiRequest('/kos', { method: 'POST', body: JSON.stringify(body) }),
  update: (id, body) =>
    apiRequest(`/kos/${id}`, { method: 'PATCH', body: JSON.stringify(body) }),
  remove: (id) => apiRequest(`/kos/${id}`, { method: 'DELETE' }),
};

export const favoritesApi = {
  list: () => apiRequest('/favorites'),
  toggle: (kosId) => apiRequest(`/favorites/${kosId}`, { method: 'POST' }),
};

export const bookingsApi = {
  list: () => apiRequest('/bookings'),
  create: (body) =>
    apiRequest('/bookings', { method: 'POST', body: JSON.stringify(body) }),
  updateStatus: (id, status) =>
    apiRequest(`/bookings/${id}/status`, {
      method: 'PATCH',
      body: JSON.stringify({ status }),
    }),
};
