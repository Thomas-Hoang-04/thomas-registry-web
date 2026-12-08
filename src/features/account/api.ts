import {
  type PublicKeyCredentialCreationOptionsJSON,
  startRegistration,
} from "@simplewebauthn/browser";
import { api } from "@/lib/api";
import type { PasskeyAdded } from "@/types/api";

export type PasswordChange = {
  currentPassword: string;
  newPassword: string;
};

export function changePassword(body: PasswordChange) {
  return api("/api/auth/password", { method: "POST", body });
}

export function confirmPassword(password: string) {
  return api("/api/auth/confirm", { method: "POST", body: { password } });
}

export async function addPasskey() {
  const optionsJSON = await api<PublicKeyCredentialCreationOptionsJSON>(
    "/api/auth/passkey/register/options",
    { method: "POST" },
  );
  const response = await startRegistration({ optionsJSON });
  return api<PasskeyAdded>("/api/auth/passkey/register", {
    method: "POST",
    body: response,
  });
}

export function renamePasskey(id: string, nickname: string) {
  return api(`/api/auth/passkeys/${id}`, {
    method: "PATCH",
    body: { nickname },
  });
}

export function removePasskey(id: string) {
  return api(`/api/auth/passkeys/${id}`, { method: "DELETE" });
}
