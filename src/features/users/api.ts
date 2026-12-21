import { api } from "@/lib/api";
import type {
  AccountPassword,
  SystemAccountBody,
  SystemSecret,
} from "@/types/api";

export function addAccount(username: string) {
  return api<AccountPassword>("/api/accounts", {
    method: "POST",
    body: { username },
  });
}

export function resetPassword(
  username: string,
  removePasskeys: boolean,
  removeTokens: boolean,
) {
  return api<AccountPassword>(`/api/accounts/${username}/password`, {
    method: "POST",
    body: { removePasskeys, removeTokens },
  });
}

export function removeAccount(username: string) {
  return api(`/api/accounts/${username}`, { method: "DELETE" });
}

export function resetTwoStep(username: string, removePasskeys: boolean) {
  return api(`/api/accounts/${username}/mfa-reset`, {
    method: "POST",
    body: { removePasskeys },
  });
}

export function addSystemAccount(username: string, body: SystemAccountBody) {
  return api<SystemSecret>("/api/system-accounts", {
    method: "POST",
    body: { username, ...body },
  });
}

export function editSystemAccount(username: string, body: SystemAccountBody) {
  return api(`/api/system-accounts/${username}`, { method: "PUT", body });
}

export function rotateSecret(username: string) {
  return api<SystemSecret>(`/api/system-accounts/${username}/secret`, {
    method: "POST",
  });
}

export function removeSystemAccount(username: string) {
  return api(`/api/system-accounts/${username}`, { method: "DELETE" });
}
