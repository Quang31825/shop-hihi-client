import axios from "axios";
import { useEffect, useState } from "react";
import type { ReactNode } from "react";
import type { User } from "../types/auth";
import * as authService from "../services/authService";
import { AuthContext } from "./auth-context";
import type { AuthContextValue } from "./auth-context";
import {
  getErrorMessage,
  SESSION_EXPIRED_EVENT,
  TOKEN_KEY,
} from "../services/api";

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(() =>
    Boolean(localStorage.getItem(TOKEN_KEY)),
  );
  const [sessionError, setSessionError] = useState("");

  useEffect(() => {
    let active = true;
    const handleExpiredSession = () => {
      localStorage.removeItem(TOKEN_KEY);
      if (active) {
        setUser(null);
        setSessionError("Phiên đăng nhập đã hết hạn. Vui lòng đăng nhập lại.");
        setLoading(false);
      }
    };

    window.addEventListener(SESSION_EXPIRED_EVENT, handleExpiredSession);
    if (!localStorage.getItem(TOKEN_KEY)) {
      return () => {
        active = false;
        window.removeEventListener(SESSION_EXPIRED_EVENT, handleExpiredSession);
      };
    }

    authService
      .getMe()
      .then((profile) => {
        if (active) setUser(profile);
      })
      .catch((error: unknown) => {
        if (!active) return;
        if (axios.isAxiosError(error) && error.response?.status === 401) {
          localStorage.removeItem(TOKEN_KEY);
          setSessionError("Phiên đăng nhập đã hết hạn. Vui lòng đăng nhập lại.");
        } else {
          setSessionError(getErrorMessage(error));
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
      window.removeEventListener(SESSION_EXPIRED_EVENT, handleExpiredSession);
    };
  }, []);

  const saveSession = (token: string, profile: User) => {
    localStorage.setItem(TOKEN_KEY, token);
    setUser(profile);
    setSessionError("");
    return profile;
  };

  const value: AuthContextValue = {
    user,
    loading,
    sessionError,
    login: async (email, password) => {
      const result = await authService.login(email, password);
      return saveSession(result.token, result.user);
    },
    register: async (fullName, email, password) => {
      const result = await authService.register(fullName, email, password);
      return saveSession(result.token, result.user);
    },
    logout: () => {
      localStorage.removeItem(TOKEN_KEY);
      setUser(null);
      setSessionError("");
    },
  };

  return <AuthContext value={value}>{children}</AuthContext>;
}
