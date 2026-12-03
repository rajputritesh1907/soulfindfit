export const API_BASE = (import.meta.env.VITE_API_URL || '').replace(/\/+$/, '');

/** Resolve backend-relative upload paths against VITE_API_URL when configured. */
export function resolveAssetUrl(url) {
  if (!url || typeof url !== 'string') return url;
  if (url.startsWith('/uploads/')) {
    return API_BASE ? `${API_BASE}${url}` : url;
  }
  return url;
}

const SESSION_STORAGE_KEY = 'soulfindfit_session_id';
const TOKEN_STORAGE_KEY = 'soulfindfit_auth_token';
const ADMIN_TOKEN_STORAGE_KEY = 'soulfindfit_admin_token';

export function getSessionId() {
  let id = localStorage.getItem(SESSION_STORAGE_KEY);
  if (!id) {
    id = `sf_${crypto.randomUUID ? crypto.randomUUID() : Math.random().toString(36).slice(2) + Date.now()}`;
    localStorage.setItem(SESSION_STORAGE_KEY, id);
  }
  return id;
}

export function getAuthToken() {
  return localStorage.getItem(TOKEN_STORAGE_KEY) || '';
}

export function setAuthToken(token) {
  if (token) {
    localStorage.setItem(TOKEN_STORAGE_KEY, token);
  } else {
    localStorage.removeItem(TOKEN_STORAGE_KEY);
  }
}

export function getAdminToken() {
  return localStorage.getItem(ADMIN_TOKEN_STORAGE_KEY) || '';
}

export function setAdminToken(token) {
  if (token) {
    localStorage.setItem(ADMIN_TOKEN_STORAGE_KEY, token);
  } else {
    localStorage.removeItem(ADMIN_TOKEN_STORAGE_KEY);
  }
}

async function apiRequest(path, options = {}) {
  const token = getAuthToken();
  const adminToken = getAdminToken();
  const headers = {
    'Content-Type': 'application/json',
    'x-session-id': getSessionId(),
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...(path.startsWith('/admin') && adminToken ? { 'x-admin-token': adminToken } : {}),
    ...(options.headers || {}),
  };

  const res = await fetch(`${API_BASE}/api${path}`, {
    ...options,
    headers,
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const err = new Error(data.error || `Request failed (${res.status})`);
    err.status = res.status;
    err.code = data.code;
    throw err;
  }
  return data;
}

export const api = {
  getStyles: () => apiRequest('/styles'),
  getStyleBySlug: (slug) => apiRequest(`/styles/${encodeURIComponent(slug)}`),
  getLooks: (params = {}) => {
    const query = new URLSearchParams();
    if (params.style && params.style !== 'all') query.set('style', params.style);
    if (params.q) query.set('q', params.q);
    if (params.trending) query.set('trending', 'true');
    if (params.occasion) query.set('occasion', params.occasion);
    const qs = query.toString();
    return apiRequest(`/looks${qs ? `?${qs}` : ''}`);
  },
  getProfile: () => apiRequest('/profile'),
  toggleWishlist: (lookId) =>
    apiRequest(`/profile/wishlist/${encodeURIComponent(lookId)}`, {
      method: 'POST',
    }),
  submitStyleFinder: (payload) =>
    apiRequest('/profile/style-finder', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
  login: (payload) =>
    apiRequest('/auth/login', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
  register: (payload) =>
    apiRequest('/auth/register', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),

  // Admin Studio API
  adminLogin: (payload) =>
    apiRequest('/admin/login', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
  getAdminSession: () => apiRequest('/admin/session'),
  getAdminOverview: () => apiRequest('/admin/overview'),
  uploadImage: (payload) =>
    apiRequest('/admin/upload', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
  fetchProductMeta: (url) =>
    apiRequest('/admin/fetch-product-meta', {
      method: 'POST',
      body: JSON.stringify({ url }),
    }),
  createLook: (payload) =>
    apiRequest('/admin/looks', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
  updateLook: (id, payload) =>
    apiRequest(`/admin/looks/${encodeURIComponent(id)}`, {
      method: 'PATCH',
      body: JSON.stringify(payload),
    }),
  deleteLook: (id) =>
    apiRequest(`/admin/looks/${encodeURIComponent(id)}`, {
      method: 'DELETE',
    }),
  createStyle: (payload) =>
    apiRequest('/admin/styles', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
  updateStyle: (id, payload) =>
    apiRequest(`/admin/styles/${encodeURIComponent(id)}`, {
      method: 'PATCH',
      body: JSON.stringify(payload),
    }),
  deleteStyle: (id) =>
    apiRequest(`/admin/styles/${encodeURIComponent(id)}`, {
      method: 'DELETE',
    }),
};
