import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/api";
import type { Health, Me } from "@/types/api";

export const HEALTH_POLL_MS = 30_000;

export function useMe() {
  return useQuery({
    queryKey: ["me"],
    queryFn: () => api<Me>("/api/auth/me"),
  });
}

export function useHealth() {
  const { data: me } = useMe();
  return useQuery({
    queryKey: ["health"],
    queryFn: () => api<Health>("/api/system/health"),
    refetchInterval: HEALTH_POLL_MS,
    enabled: me?.mfaSetupRequired === false,
  });
}
