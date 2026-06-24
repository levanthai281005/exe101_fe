import type { UserRole } from "@/shared/types/auth.type";

export interface AuthUser {
  id: string;
  email: string;
  name: string;
  role: Exclude<UserRole, "guest">;
}
export interface LoginCredentials {
  email: string;
  password: string;
}
export interface LoginResponse {
  user: AuthUser;
  accessToken: string;
}
