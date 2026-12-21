import { useQuery, useQueryClient } from "@tanstack/react-query";
import { api } from "@/lib/api";
import type { AccessToken, Mfa, Passkey } from "@/types/api";

const PASSKEYS_KEY = ["passkeys"];
const MFA_KEY = ["mfa"];
const ME_KEY = ["me"];
const TOKENS_KEY = ["tokens"];

export function usePasskeys() {
  return useQuery({
    queryKey: PASSKEYS_KEY,
    queryFn: () => api<Passkey[]>("/api/auth/passkeys"),
    refetchOnWindowFocus: false,
  });
}

export function useMfa() {
  return useQuery({
    queryKey: MFA_KEY,
    queryFn: () => api<Mfa>("/api/auth/mfa"),
  });
}

export function useTokens() {
  return useQuery({
    queryKey: TOKENS_KEY,
    queryFn: () => api<AccessToken[]>("/api/tokens"),
  });
}

function useRefresh(keys: string[][]) {
  const queryClient = useQueryClient();
  return () =>
    Promise.all(
      keys.map((queryKey) => queryClient.invalidateQueries({ queryKey })),
    );
}

export function useRefreshPasskeys() {
  return useRefresh([PASSKEYS_KEY, MFA_KEY, ME_KEY]);
}

export function useRefreshTwoStep() {
  return useRefresh([MFA_KEY, ME_KEY]);
}

export function useRefreshTokens() {
  return useRefresh([TOKENS_KEY]);
}
