import { HttpResponse, http } from "msw";
import type { LoginRequest } from "@/features/auth/api";
import { health, me } from "./fixtures";

const SESSION_COOKIE = "__Host-session";

// noinspection JSUnusedGlobalSymbols
const LOGIN: Record<string, () => Promise<Response> | Response> = {
  right: async () => {
    await cookieStore.set({
      name: SESSION_COOKIE,
      value: "fixture",
      sameSite: "strict",
    });
    return new HttpResponse(null, { status: 204 });
  },

  limited: () => new HttpResponse(null, { status: 429 }),
  blocked: () => HttpResponse.text("error code: 1006", { status: 403 }),
};

function wrong() {
  return HttpResponse.json(
    { code: "wrong_credentials", message: "Wrong username or password" },
    { status: 401 },
  );
}

export const handlers = [
  http.post("/api/auth/login", async ({ request }) => {
    const { password } = (await request.json()) as LoginRequest;
    return (LOGIN[password] ?? wrong)();
  }),
  http.get("/api/auth/me", () => HttpResponse.json(me)),
  http.get("/api/system/health", () => HttpResponse.json(health)),
];
