import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/api";
import type { RepoDetail } from "@/types/api";

export function useRepo(name: string) {
  return useQuery({
    queryKey: ["repo", name],
    queryFn: () => api<RepoDetail>(`/api/repos/${name}`),
  });
}
