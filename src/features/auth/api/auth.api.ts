import { apiClient } from "@/shared/lib/axios";
import type {
  AuthUser,
  LoginCredentials,
  LoginResponse,
} from "@/features/auth/types/auth.type";

export async function login(credentials: LoginCredentials) {
  const { data } = await apiClient.post<LoginResponse>(
    "/auth/login",
    credentials,
  );
  return data;
}

export async function getCurrentUser() {
  const { data } = await apiClient.get<LoginResponse>("/auth/me");
  return data;
}

export async function logout() {
  await apiClient.post<void>("/auth/logout");
}
export type { AuthUser };
