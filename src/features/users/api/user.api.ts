import { apiClient } from "@/shared/lib/axios";
import type { User } from "@/features/users/types/user.type";

export async function getUsers() {
  const { data } = await apiClient.get<User[]>("/users");
  return data;
}
