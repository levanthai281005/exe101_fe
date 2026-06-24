"use client";

import { useQuery } from "@tanstack/react-query";
import { getCurrentUser } from "@/features/auth/api/auth.api";
import { useAuthStore } from "@/features/auth/stores/auth.store";
import { QUERY_KEYS } from "@/shared/constants/query-key.constant";

export function useAuthSession() {
  const setAuth = useAuthStore((state) => state.setAuth);
  const clearAuth = useAuthStore((state) => state.clearAuth);
  return useQuery({
    queryKey: QUERY_KEYS.auth.me,
    queryFn: async () => {
      try {
        const session = await getCurrentUser();
        setAuth(session.user, session.accessToken);
        return session.user;
      } catch (error) {
        clearAuth();
        throw error;
      }
    },
    retry: false,
  });
}
