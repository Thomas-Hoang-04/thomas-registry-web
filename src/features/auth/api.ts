import {
  type PublicKeyCredentialRequestOptionsJSON,
  startAuthentication,
  WebAuthnAbortService,
} from "@simplewebauthn/browser";
import { api } from "@/lib/api";

let latest = 0;

export type LoginRequest = {
  username: string;
  password: string;
};

export function login(body: LoginRequest) {
  return api("/api/auth/login", { method: "POST", body });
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
