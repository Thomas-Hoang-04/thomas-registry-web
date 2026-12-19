import { afterEach, expect, test, vi } from "vitest";
import { ApiError, api, NetworkError } from "./api";

const JSON_HEADERS = { "Content-Type": "application/json" };

function answer(body: string | null, status: number, headers = {}) {
  const fetch = vi.fn(async () => new Response(body, { status, headers }));
  vi.stubGlobal("fetch", fetch);
  return fetch;
}

afterEach(() => {
  vi.unstubAllGlobals();
});

test("a read sends no body and returns the JSON it gets", async () => {
  const fetch = answer(
    '{"registry":"up","lastSyncAt":null}',
    200,
    JSON_HEADERS,
  );
  expect(await api("/api/system/health")).toEqual({
    registry: "up",
    lastSyncAt: null,
  });
  expect(fetch).toHaveBeenCalledWith("/api/system/health", { method: "GET" });
});

test("a write sends JSON, and 204 returns nothing", async () => {
  const fetch = answer(null, 204);
  const body = { username: "thomas", password: "right" };
  expect(await api("/api/auth/login", { method: "POST", body })).toBe(
    undefined,
  );
  expect(fetch).toHaveBeenCalledWith("/api/auth/login", {
    method: "POST",
    headers: JSON_HEADERS,
    body: '{"username":"thomas","password":"right"}',
  });
});

test("a file is sent as it is, with its own type", async () => {
  const fetch = answer('{"id":"7c1e"}', 201, JSON_HEADERS);
  const body = new File(["png"], "flow.png", { type: "image/png" });
  await api("/api/readme-images/team/tool", { method: "POST", body });
  expect(fetch).toHaveBeenCalledWith("/api/readme-images/team/tool", {
    method: "POST",
    body,
  });
});

test("an API error carries its status, code and message", async () => {
  answer(
    '{"code":"wrong_credentials","message":"Wrong username or password"}',
    401,
    { "Content-Type": "application/json; charset=UTF-8" },
  );
  const error = await api("/api/auth/login", { method: "POST" }).catch(
    (e) => e,
  );
  expect(error).toBeInstanceOf(ApiError);
  expect(error).toMatchObject({
    status: 401,
    code: "wrong_credentials",
    message: "Wrong username or password",
    data: {
      code: "wrong_credentials",
      message: "Wrong username or password",
    },
  });
});

test("an error page from Caddy or Cloudflare is told apart by status", async () => {
  answer("<html lang='en'>error code: 1015</html>", 429, {
    "Content-Type": "text/html",
  });
  expect(await api("/api/auth/me").catch((e) => e)).toMatchObject({
    status: 429,
    code: "rate_limited",
  });
  answer("<html lang='en'>error code: 1006</html>", 403, {
    "Content-Type": "text/html",
  });
  expect(await api("/api/auth/me").catch((e) => e)).toMatchObject({
    status: 403,
    code: "",
  });
});

test("a request that never arrives, or an answer cut off, is a NetworkError", async () => {
  vi.stubGlobal(
    "fetch",
    vi.fn(async () => {
      throw new TypeError("fetch failed");
    }),
  );
  await expect(api("/api/auth/me")).rejects.toBeInstanceOf(NetworkError);
  answer('{"code":"mfa_', 401, JSON_HEADERS);
  await expect(api("/api/auth/me")).rejects.toBeInstanceOf(NetworkError);
});
