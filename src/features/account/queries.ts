import { useQuery, useQueryClient } from "@tanstack/react-query";
import { api } from "@/lib/api";
import type { Passkey } from "@/types/api";

const PASSKEYS_KEY = ["passkeys"];

export function usePasskeys() {
  return useQuery({
    queryKey: PASSKEYS_KEY,
    queryFn: () => api<Passkey[]>("/api/auth/passkeys"),
    refetchOnWindowFocus: false,
  });
}

export function useRefreshPasskeys() {
  const queryClient = useQueryClient();
  return () => queryClient.invalidateQueries({ queryKey: PASSKEYS_KEY });
}
