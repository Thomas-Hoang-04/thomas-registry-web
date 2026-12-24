import {
  keepPreviousData,
  skipToken,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import { useDebounced } from "@/hooks/use-debounced";
import { api } from "@/lib/api";
import type { RepoPage, Rules } from "@/types/api";
import { previewRule } from "./api";
import { fieldsOf, isReady, type RuleDraft } from "./rule";

export const GENERAL_SCOPE = "_default";
const RULES_KEY = ["retention"];
const PREVIEW_KEY = ["retention-preview"];
const PREVIEW_DELAY_MS = 300;
const NAMES_MAX = 100;

export function useRules() {
  return useQuery({
    queryKey: RULES_KEY,
    queryFn: () => api<Rules>("/api/retention"),
  });
}

export function usePreview(scope: string, draft: RuleDraft) {
  const settled = useDebounced(draft, PREVIEW_DELAY_MS);
  return useQuery({
    queryKey: [...PREVIEW_KEY, scope, fieldsOf(settled)],
    queryFn: isReady(settled) ? () => previewRule(scope, settled) : skipToken,
    placeholderData: keepPreviousData,
  });
}

export function useRepoNames() {
  return useQuery({
    queryKey: ["repos", "names"],
    queryFn: () =>
      api<RepoPage>(
        `/api/repos?${new URLSearchParams({ q: "", sort: "name", page: "1", size: String(NAMES_MAX) })}`,
      ),
    select: ({ items }) => items.map(({ name }) => name),
  });
}

export function useRefreshRules() {
  const queryClient = useQueryClient();
  return () =>
    Promise.all(
      [RULES_KEY, PREVIEW_KEY].map((queryKey) =>
        queryClient.invalidateQueries({ queryKey }),
      ),
    );
}
