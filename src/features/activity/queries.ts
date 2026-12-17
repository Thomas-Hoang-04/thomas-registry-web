import { keepPreviousData, useInfiniteQuery } from "@tanstack/react-query";
import { api } from "@/lib/api";
import type { ActivityFeed, ActivityRow } from "@/types/api";

export const ALL = "all";

export type ActionFilter = typeof ALL | ActivityRow["action"];

export type ActivityFilters = {
  q: string;
  repo: string;
  tag: string;
  action: ActionFilter;
};

export function useActivity({ q, repo, tag, action }: ActivityFilters) {
  return useInfiniteQuery({
    queryKey: ["activity", { q, repo, tag, action }],
    queryFn: ({ pageParam }) => {
      const query = new URLSearchParams({
        q,
        repo,
        tag,
        action: action === ALL ? "" : action,
      });
      if (pageParam) query.set("before", pageParam);
      return api<ActivityFeed>(`/api/activity?${query}`);
    },
    initialPageParam: null as string | null,
    getNextPageParam: (last) => last.next,
    placeholderData: keepPreviousData,
  });
}
