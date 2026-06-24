import type { UserRole } from "@/shared/types/auth.type";
export interface User {
  id: string;
  name: string;
  email: string;
  role: Exclude<UserRole, "guest">;
}
