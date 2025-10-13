"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { AUTH } from "@/lib/services/auth";
import { makeRequestClient } from "@/lib/services/api-client";
import { API_ROUTES } from "@/lib/constants/api-routes";
import type {
  User,
  LoginApiResponse,
  UserMeResponse,
  RefreshTokenResponse,
} from "@/models/user";
import type { AxiosErrorResponse } from "@/models/api";

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  login: (
    email: string,
    password: string
  ) => Promise<{ success: boolean; message?: string }>;
  logout: () => Promise<void>;
  refreshUser: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const isAuthenticated = !!user && AUTH.isAuthenticated();

  useEffect(() => {
    const initializeAuth = async () => {
      try {
        const storedUser = AUTH.getUser();
        const token = AUTH.getAccessToken();

        if (storedUser && token && AUTH.isAuthenticated()) {
          setUser(storedUser);
        } else if (token) {
          await refreshUser();
        }
      } catch (error) {
        console.error("Auth initialization error:", error);
        AUTH.logout();
      } finally {
        setIsLoading(false);
      }
    };

    initializeAuth();
  }, []);

  const login = async (email: string, password: string) => {
    try {
      setIsLoading(true);

      const response = await makeRequestClient({
        url: API_ROUTES.AUTH.login,
        method: "POST",
        data: {
          username: email,
          loginType: "email",
          password: password,
        },
        public: true,
      });

      const { token, user_info } = (response.data as LoginApiResponse).data;
      const { access_token, refresh_token, expires_at } = token;

      AUTH.setAccessToken(access_token);
      AUTH.setRefreshToken(refresh_token);
      AUTH.setExpiresAt(expires_at);
      AUTH.setUser(user_info);
      setUser(user_info);

      return { success: true };
    } catch (error: unknown) {
      const err = error as AxiosErrorResponse;
      console.error("Login error:", err);
      return {
        success: false,
        message: err.response?.data?.message || "Login failed",
      };
    } finally {
      setIsLoading(false);
    }
  };

  const logout = async () => {
    try {
      setIsLoading(true);
      await makeRequestClient({
        url: API_ROUTES.AUTH.logout,
        method: "POST",
      });
    } catch (error) {
      console.error("Logout API error:", error);
    } finally {
      AUTH.logout();
      setUser(null);
      setIsLoading(false);
    }
  };

  const refreshUser = async () => {
    try {
      const response = await makeRequestClient({
        url: API_ROUTES.AUTH.me,
        method: "GET",
      });

      const userData = (response.data as UserMeResponse).data.user_info;
      AUTH.setUser(userData);
      setUser(userData);
    } catch (error) {
      console.error("Refresh user error:", error);
      AUTH.logout();
      setUser(null);
    }
  };

  const value: AuthContextType = {
    user,
    isLoading,
    isAuthenticated,
    login,
    logout,
    refreshUser,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
