import { api } from "@/lib/api";
import type { AccountPassword } from "@/types/api";

export function addAccount(username: string) {
  return api<AccountPassword>("/api/accounts", {
    method: "POST",
    body: { username },
  });
}

export function resetPassword(username: string, removePasskeys: boolean) {
  return api<AccountPassword>(`/api/accounts/${username}/password`, {
    method: "POST",
    body: { removePasskeys },
  });
}

export function removeAccount(username: string) {
  return api(`/api/accounts/${username}`, { method: "DELETE" });
}
