import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/api";
import type { Overview } from "@/types/api";

const OVERVIEW_POLL_MS = 30_000;

export function useOverview() {
  return useQuery({
    queryKey: ["overview"],
    queryFn: () => api<Overview>("/api/overview"),
    refetchInterval: OVERVIEW_POLL_MS,
  });
}
