import axios, { AxiosRequestConfig } from 'axios';

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

// --- Auth storage helpers -------------------------------------------------
const TOKEN_KEY = 'crm_token';
const REFRESH_TOKEN_KEY = 'crm_refresh_token';

function getToken(): string | null {
  if (typeof window === 'undefined') return null;
  return localStorage.getItem(TOKEN_KEY);
}

function getRefreshToken(): string | null {
  if (typeof window === 'undefined') return null;
  return localStorage.getItem(REFRESH_TOKEN_KEY);
}

function persistAccessToken(token: string) {
  if (typeof window === 'undefined') return;
  localStorage.setItem(TOKEN_KEY, token);
  // Keep the middleware cookie in sync so server-side route guards stay valid.
  document.cookie = `crm_token=${token}; path=/; max-age=${60 * 60 * 24 * 7}; SameSite=Lax`;
}

function clearAuthStorage() {
  if (typeof window === 'undefined') return;
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(REFRESH_TOKEN_KEY);
  localStorage.removeItem('crm_user');
  document.cookie = 'crm_token=; path=/; max-age=0';
}

// --- Request interceptor: inject the access token -------------------------
api.interceptors.request.use(
  (config) => {
    const token = getToken();
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// --- Response interceptor: transparent access-token refresh on 401 --------
// Access tokens are short-lived (15m). When one expires the backend returns
// 401; we attempt a single refresh using the stored refresh token, then retry
// the original request. Concurrent 401s share one in-flight refresh.
let refreshPromise: Promise<string> | null = null;

async function refreshAccessToken(): Promise<string> {
  const refreshToken = getRefreshToken();
  if (!refreshToken) {
    throw new Error('No refresh token available');
  }
  // Use a bare axios call so we don't recurse through this interceptor.
  const response = await axios.post(
    `${api.defaults.baseURL}/auth/refresh-token`,
    { refreshToken }
  );
  const data = response.data?.data ?? response.data;
  const newToken: string | undefined = data?.token || data?.accessToken;
  const newRefreshToken: string | undefined = data?.refreshToken;
  if (!newToken) {
    throw new Error('Refresh response did not contain a token');
  }
  persistAccessToken(newToken);
  if (newRefreshToken && typeof window !== 'undefined') {
    localStorage.setItem(REFRESH_TOKEN_KEY, newRefreshToken);
  }
  return newToken;
}

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config as AxiosRequestConfig & { _retry?: boolean };
    const status = error.response?.status;
    const url: string = originalRequest?.url || '';

    const isAuthEndpoint =
      url.includes('/auth/login') || url.includes('/auth/refresh-token');

    if (status === 401 && originalRequest && !originalRequest._retry && !isAuthEndpoint) {
      originalRequest._retry = true;
      try {
        if (!refreshPromise) {
          refreshPromise = refreshAccessToken().finally(() => {
            refreshPromise = null;
          });
        }
        const newToken = await refreshPromise;
        originalRequest.headers = {
          ...originalRequest.headers,
          Authorization: `Bearer ${newToken}`,
        };
        return api(originalRequest);
      } catch (refreshError) {
        // Refresh failed — session is no longer valid. Clear and bounce to login.
        clearAuthStorage();
        if (typeof window !== 'undefined' && window.location.pathname !== '/login') {
          window.location.href = '/login';
        }
        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error);
  }
);

export default api;