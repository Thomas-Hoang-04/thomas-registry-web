import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/api";
import type { ImageDetail } from "@/types/api";

export function useImage(name: string, ref: string) {
  return useQuery({
    queryKey: ["image", name, ref],
    queryFn: () =>
      api<ImageDetail>(`/api/images/${name}?${new URLSearchParams({ ref })}`),
  });
}
