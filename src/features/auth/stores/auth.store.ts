"use client";

import { create } from "zustand";
import { setApiAccessToken } from "@/shared/lib/axios";
import type { AuthUser } from "@/features/auth/types/auth.type";

interface AuthState {
  user: AuthUser | null;
  accessToken: string | null;
  isAuthenticated: boolean;
  setAuth: (user: AuthUser, accessToken: string) => void;
  clearAuth: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  accessToken: null,
  isAuthenticated: false,
  setAuth: (user, accessToken) => {
    setApiAccessToken(accessToken);
    set({ user, accessToken, isAuthenticated: true });
  },
  clearAuth: () => {
    setApiAccessToken(null);
    set({ user: null, accessToken: null, isAuthenticated: false });
  },
}));
