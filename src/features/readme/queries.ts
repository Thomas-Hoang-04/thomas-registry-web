import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/api";
import type { Readme } from "@/types/api";

export function useReadme(name: string) {
  return useQuery({
    queryKey: ["readme", name],
    queryFn: () => api<Readme>(`/api/readme/${name}`),
  });
}
