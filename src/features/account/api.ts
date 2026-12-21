import {
  type PublicKeyCredentialCreationOptionsJSON,
  type PublicKeyCredentialRequestOptionsJSON,
  startAuthentication,
  startRegistration,
} from "@simplewebauthn/browser";
import { api } from "@/lib/api";
import type {
  CreatedToken,
  DefaultMethod,
  NewCodes,
  NewToken,
  PasskeyAdded,
  TotpSetup,
} from "@/types/api";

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

export async function confirmPasskey() {
  const optionsJSON = await api<PublicKeyCredentialRequestOptionsJSON>(
    "/api/auth/confirm/passkey/options",
    { method: "POST" },
  );
  const response = await startAuthentication({ optionsJSON });
  return api("/api/auth/confirm/passkey", { method: "POST", body: response });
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

export function setUpTotp() {
  return api<TotpSetup>("/api/auth/mfa/totp/setup", { method: "POST" });
}

export function enableTotp(code: string) {
  return api<NewCodes>("/api/auth/mfa/totp/enable", {
    method: "POST",
    body: { code },
  });
}

export function removeTotp() {
  return api("/api/auth/mfa/totp", { method: "DELETE" });
}

export function newRecoveryCodes() {
  return api<NewCodes>("/api/auth/mfa/recovery-codes", { method: "POST" });
}

export function turnOffTwoStep() {
  return api("/api/auth/mfa", { method: "DELETE" });
}

export function setDefaultMethod(method: DefaultMethod) {
  return api("/api/auth/mfa/default", { method: "PUT", body: { method } });
}

export function createToken(body: NewToken) {
  return api<CreatedToken>("/api/tokens", { method: "POST", body });
}

export function revokeToken(id: string) {
  return api(`/api/tokens/${id}`, { method: "DELETE" });
}
