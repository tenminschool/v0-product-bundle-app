import { getCookie, setCookie, deleteCookie } from "cookies-next";

interface CookieOptions {
  maxAge?: number;
  secure?: boolean;
  sameSite?: "strict" | "lax" | "none";
  [key: string]: unknown;
}

export const COOKIE_STORAGE = {
  getItem: (key: string) => getCookie(key),
  setItem: (key: string, value: string, options?: CookieOptions) => {
    setCookie(key, value, {
      maxAge: 60 * 60 * 24 * 7, // 7 days
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      ...options,
    });
  },
  removeItem: (key: string) => deleteCookie(key),
};
