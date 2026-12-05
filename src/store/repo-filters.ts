import { create } from "zustand";
import type { RepoSort } from "@/types/api";

type RepoFiltersState = {
  q: string;
  sort: RepoSort;
  setQ: (q: string) => void;
  setSort: (sort: RepoSort) => void;
};

export const useRepoFilters = create<RepoFiltersState>()((set) => ({
  q: "",
  sort: "pushed",
  setQ: (q) => set({ q }),
  setSort: (sort) => set({ sort }),
}));
