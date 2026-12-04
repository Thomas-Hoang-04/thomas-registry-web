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
