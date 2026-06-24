"use client";

import { useQuery } from "@tanstack/react-query";
import { getUsers } from "@/features/users/api/user.api";
import { QUERY_KEYS } from "@/shared/constants/query-key.constant";

export function useUsers() {
  return useQuery({ queryKey: QUERY_KEYS.users.all, queryFn: getUsers });
}
