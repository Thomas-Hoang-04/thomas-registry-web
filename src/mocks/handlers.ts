import { HttpResponse, http } from "msw";
import type { LoginRequest } from "@/features/auth/api";
import { health, me, member } from "./fixtures";

const SESSION_COOKIE = "__Host-session";

// noinspection JSUnusedGlobalSymbols
const LOGIN: Record<
  string,
  (username: string) => Promise<Response> | Response
> = {
  right: async (username) => {
    await cookieStore.set({
      name: SESSION_COOKIE,
      value: username,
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
    const { username, password } = (await request.json()) as LoginRequest;
    return (LOGIN[password] ?? wrong)(username);
  }),
  http.post("/api/auth/logout", async () => {
    await cookieStore.delete(SESSION_COOKIE);
    return new HttpResponse(null, { status: 204 });
  }),
  http.get("/api/auth/me", ({ cookies }) =>
    HttpResponse.json(
      cookies[SESSION_COOKIE] === member.username ? member : me,
    ),
  ),
  http.get("/api/system/health", () => HttpResponse.json(health)),
];
