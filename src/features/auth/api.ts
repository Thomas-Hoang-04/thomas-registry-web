import {
  type PublicKeyCredentialRequestOptionsJSON,
  startAuthentication,
} from "@simplewebauthn/browser";
import { api } from "@/lib/api";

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

export async function passkeyLogin(useBrowserAutofill: boolean) {
  const optionsJSON = await api<PublicKeyCredentialRequestOptionsJSON>(
    "/api/auth/passkey/login/options",
    { method: "POST" },
  );
  const response = await startAuthentication({
    optionsJSON,
    useBrowserAutofill,
  });
  return api("/api/auth/passkey/login", { method: "POST", body: response });
}
