import { useQuery, useQueryClient } from "@tanstack/react-query";
import { api } from "@/lib/api";
import type { RepoDetail } from "@/types/api";

const AFTER_DELETE = [["repo"], ["repos"], ["overview"], ["activity"]];

export function useRepo(name: string) {
  return useQuery({
    queryKey: ["repo", name],
    queryFn: () => api<RepoDetail>(`/api/repos/${name}`),
  });
}

export function useRefreshAfterDelete() {
  const queryClient = useQueryClient();
  return () =>
    Promise.all(
      AFTER_DELETE.map((queryKey) =>
        queryClient.invalidateQueries({ queryKey }),
      ),
    );
}
