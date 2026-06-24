"use client";

import { useMutation } from "@tanstack/react-query";
import { login } from "@/features/auth/api/auth.api";
import { useAuthStore } from "@/features/auth/stores/auth.store";

export function useLogin() {
  const setAuth = useAuthStore((state) => state.setAuth);
  return useMutation({
    mutationFn: login,
    onSuccess: ({ user, accessToken }) => setAuth(user, accessToken),
  });
}
