import {
  type PublicKeyCredentialRequestOptionsJSON,
  startAuthentication,
  WebAuthnAbortService,
} from "@simplewebauthn/browser";
import { api } from "@/lib/api";
import type { LoginNext, MfaMethod } from "@/types/api";

let latest = 0;

export type LoginRequest = {
  username: string;
  password: string;
};

export function login(body: LoginRequest) {
  return api<LoginNext | undefined>("/api/auth/login", {
    method: "POST",
    body,
  });
}

export function codeStep(method: MfaMethod, code: string) {
  return api(`/api/auth/mfa/${method}`, { method: "POST", body: { code } });
}

export async function passkeyStep() {
  const optionsJSON = await api<PublicKeyCredentialRequestOptionsJSON>(
    "/api/auth/mfa/passkey/options",
    { method: "POST" },
  );
  const response = await startAuthentication({ optionsJSON });
  return api("/api/auth/mfa/passkey", { method: "POST", body: response });
}

export function logout() {
  return api("/api/auth/logout", { method: "POST" });
}

export function cancelPasskeyLogin() {
  latest++;
  WebAuthnAbortService.cancelCeremony();
}

export async function passkeyLogin(useBrowserAutofill: boolean) {
  const call = ++latest;
  const optionsJSON = await api<PublicKeyCredentialRequestOptionsJSON>(
    "/api/auth/passkey/login/options",
    { method: "POST" },
  );
  if (call !== latest) throw new Error("Superseded");
  const response = await startAuthentication({
    optionsJSON,
    useBrowserAutofill,
  });
  return api("/api/auth/passkey/login", { method: "POST", body: response });
}
