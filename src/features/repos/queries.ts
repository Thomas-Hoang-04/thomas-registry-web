import { keepPreviousData, useInfiniteQuery } from "@tanstack/react-query";
import { api } from "@/lib/api";
import type { RepoPage, RepoSort } from "@/types/api";

const PAGE_SIZE = 20;

export function useRepos(q: string, sort: RepoSort) {
  return useInfiniteQuery({
    queryKey: ["repos", q, sort],
    queryFn: ({ pageParam }) =>
      api<RepoPage>(
        `/api/repos?${new URLSearchParams({ q, sort, page: String(pageParam), size: String(PAGE_SIZE) })}`,
      ),
    initialPageParam: 1,
    getNextPageParam: (last, pages) =>
      pages.length * PAGE_SIZE < last.total ? pages.length + 1 : undefined,
    placeholderData: keepPreviousData,
  });
}
