import { COOKIE_STORAGE } from "@/lib/utils/cookie-storage";
import { COOKIES_KEY } from "@/lib/constants/cookies";
import { JSONparse } from "@/lib/utils/json-parse";
import type { User } from "@/models/user";

// Auth service following ssr_10mins_web patterns
export const AUTH = {
  setAccessToken: (token: string) => {
    COOKIE_STORAGE.setItem(COOKIES_KEY.ACCESS_TOKEN, token);
  },

  setRefreshToken: (token: string) => {
    COOKIE_STORAGE.setItem(COOKIES_KEY.REFRESH_TOKEN, token);
  },

  setExpiresAt: (expiresAt: string) => {
    COOKIE_STORAGE.setItem(COOKIES_KEY.EXPIRES_AT, expiresAt);
  },

  setUser: (user: User) => {
    COOKIE_STORAGE.setItem(COOKIES_KEY.USER, JSON.stringify(user));
  },

  getAccessToken: () => {
    return COOKIE_STORAGE.getItem(COOKIES_KEY.ACCESS_TOKEN) as string;
  },

  getRefreshToken: () => {
    return COOKIE_STORAGE.getItem(COOKIES_KEY.REFRESH_TOKEN) as string;
  },

  getExpiresAt: () => {
    return COOKIE_STORAGE.getItem(COOKIES_KEY.EXPIRES_AT) as string;
  },

  getUser: (): User | null => {
    return JSONparse(COOKIE_STORAGE.getItem(COOKIES_KEY.USER) as string);
  },

  logout: () => {
    COOKIE_STORAGE.removeItem(COOKIES_KEY.ACCESS_TOKEN);
    COOKIE_STORAGE.removeItem(COOKIES_KEY.REFRESH_TOKEN);
    COOKIE_STORAGE.removeItem(COOKIES_KEY.USER);
    COOKIE_STORAGE.removeItem(COOKIES_KEY.EXPIRES_AT);

    // Redirect to login page
    if (typeof window !== "undefined") {
      window.location.href = "/login";
    }
  },

  isAuthenticated: () => {
    const token = AUTH.getAccessToken();
    const expiresAt = AUTH.getExpiresAt();

    if (!token || !expiresAt) {
      return false;
    }

    const now = new Date();
    const expiry = new Date(parseInt(expiresAt) * 1000);

    return now < expiry;
  },
};
