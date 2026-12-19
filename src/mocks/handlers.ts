import { delay, HttpResponse, http } from "msw";
import type { LoginRequest } from "@/features/auth/api";
import type { Account, ActivityRow, Overview, RepoSummary } from "@/types/api";
import {
  accounts,
  activity,
  creationOptions,
  gcDryRun,
  gcFailed,
  health,
  healthDown,
  image,
  me,
  member,
  memberNoReadme,
  memberPasskeys,
  memberRepo,
  mfaLogin,
  NEW_PASSWORD,
  noReadme,
  olderRepos,
  overview,
  passkeyAdded,
  passkeys,
  readme,
  readmeImage,
  readmeImageSvg,
  repo,
  repos,
  requestOptions,
  signature,
  tagsChanged,
} from "./fixtures";

const SESSION_COOKIE = "__Host-session";
const OFFLINE_USER = "offline";
const EMPTY_USER = "empty";
const MORE_USER = "more";
const SIGNED_USER = "signed";
const REPO_PATH = "/api/repos/";
const IMAGE_PATH = "/api/images/";
const SLOW_USER = "slow";
const BROKEN_USER = "broken";
const ACCOUNTS_PATH = "/api/accounts";
const RIGHT_PASSWORD = "right";
const CONFIRMED_COOKIE = "hub-confirmed";
const CONFIRM_MS = 5 * 60_000;
const PASSKEY_PATH = "/api/auth/passkey";
const PASSKEYS_PATH = "/api/auth/passkeys";
const DRY_RUN_USER = "dryrun";
const GC_FAILED_USER = "gcfailed";
const CHANGED_USER = "changed";
const NEW_TAG = "stable";
const TAGS_PATH = "/api/tags/";
const ACTIVITY_PAGE = 11;
const SYSTEM_USER = "hub-bot";
const README_PATH = "/api/readme/";
const README_IMAGES_PATH = "/api/readme-images/";
const NO_README_USER = "noreadme";
const FULL_USER = "full";
const UPLOAD_MS = 1_500;
const IMAGE_TYPES = ["image/png", "image/jpeg", "image/gif", "image/webp"];
const IMAGE_MAX_BYTES = 2_000_000;
const MFA_COOKIE = "__Host-mfa";
const MFA_PATH = "/api/auth/mfa";
const RIGHT_CODES: Record<string, string> = {
  totp: "123456",
  recovery: "7k2mq-9xw4p",
};

const GC_BY_USER: Record<string, Overview["gc"]> = {
  [DRY_RUN_USER]: gcDryRun,
  [GC_FAILED_USER]: gcFailed,
};

const REPOS_BY_USER: Record<string, RepoSummary[]> = {
  [EMPTY_USER]: [],
  [MORE_USER]: [...repos.items, ...olderRepos],
};

const REPO_ORDER: Record<string, (a: RepoSummary, b: RepoSummary) => number> = {
  name: (a, b) => a.name.localeCompare(b.name),
  pushed: (a, b) => (b.lastPushedAt ?? "").localeCompare(a.lastPushedAt ?? ""),
  size: (a, b) => b.sizeBytes - a.sizeBytes,
  pulls: (a, b) => b.pullCount - a.pullCount,
};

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
  twostep: async (username) => {
    await cookieStore.set({
      name: MFA_COOKIE,
      value: username,
      sameSite: "strict",
    });
    return HttpResponse.json(mfaLogin);
  },
  limited: () => new HttpResponse(null, { status: 429 }),
  blocked: () => HttpResponse.text("error code: 1006", { status: 403 }),
};

function notFound() {
  return HttpResponse.json(
    { code: "not_found", message: "Not found" },
    { status: 404 },
  );
}

function systemAccount() {
  return HttpResponse.json(
    {
      code: "system_account",
      message: "System accounts can't sign in to the hub",
    },
    { status: 403 },
  );
}

function refused(status: number, code: string, message: string) {
  return HttpResponse.json({ code, message }, { status });
}

function hidePuller({ action, actor }: ActivityRow) {
  return action === "pull" ? null : actor;
}

async function secondStep(username: string | undefined, right: boolean) {
  if (!username) return refused(401, "not_signed_in", "Sign in first");
  if (!right) return refused(401, "mfa_failed", "That code didn't work");
  await cookieStore.delete(MFA_COOKIE);
  return LOGIN[RIGHT_PASSWORD](username);
}

function wrong() {
  return HttpResponse.json(
    { code: "wrong_credentials", message: "Wrong username or password" },
    { status: 401 },
  );
}

function wrongPassword() {
  return HttpResponse.json(
    { code: "wrong_password", message: "Current password is wrong" },
    { status: 403 },
  );
}

export const handlers = [
  http.post("/api/auth/login", async ({ request }) => {
    const { username, password } = (await request.json()) as LoginRequest;
    if (username === SYSTEM_USER) return systemAccount();
    return (LOGIN[password] ?? wrong)(username);
  }),
  http.post(`${MFA_PATH}/passkey/options`, ({ cookies }) =>
    cookies[MFA_COOKIE]
      ? HttpResponse.json(requestOptions)
      : refused(401, "not_signed_in", "Sign in first"),
  ),
  http.post(`${MFA_PATH}/passkey`, ({ cookies }) =>
    secondStep(cookies[MFA_COOKIE], true),
  ),
  http.post(`${MFA_PATH}/:method`, async ({ params, request, cookies }) => {
    const { code } = (await request.json()) as { code: string };
    return secondStep(
      cookies[MFA_COOKIE],
      code === RIGHT_CODES[String(params.method)],
    );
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
  http.get("/api/system/health", ({ cookies }) =>
    HttpResponse.json(
      cookies[SESSION_COOKIE] === OFFLINE_USER ? healthDown : health,
    ),
  ),
  http.get("/api/overview", ({ cookies }) =>
    HttpResponse.json({
      ...overview,
      gc: GC_BY_USER[cookies[SESSION_COOKIE]] ?? overview.gc,
      stale: cookies[SESSION_COOKIE] === OFFLINE_USER,
    }),
  ),
  http.get("/api/repos", ({ request, cookies }) => {
    const { q, sort, page, size } = Object.fromEntries(
      new URL(request.url).searchParams,
    );
    const start = (Number(page) - 1) * Number(size);
    const matching = (REPOS_BY_USER[cookies[SESSION_COOKIE]] ?? repos.items)
      .filter(({ name }) => name.includes(q.toLowerCase()))
      .sort(REPO_ORDER[sort]);
    return HttpResponse.json({
      items: matching.slice(start, start + Number(size)),
      total: matching.length,
      stale: cookies[SESSION_COOKIE] === OFFLINE_USER,
    });
  }),
  http.get(`${REPO_PATH}*`, ({ request, cookies }) => {
    const name = new URL(request.url).pathname.slice(REPO_PATH.length);
    if (name !== repo.name) return notFound();
    const user = cookies[SESSION_COOKIE];
    const shown = user === member.username ? memberRepo : repo;
    return HttpResponse.json({
      ...shown,
      tags: user === SIGNED_USER ? [...shown.tags, signature] : shown.tags,
      stale: user === OFFLINE_USER,
    });
  }),
  http.get(`${README_PATH}*`, ({ request, cookies }) => {
    const name = new URL(request.url).pathname.slice(README_PATH.length);
    if (name !== repo.name) return notFound();
    const user = cookies[SESSION_COOKIE];
    if (user === member.username) return HttpResponse.json(memberNoReadme);
    if (user === NO_README_USER) return HttpResponse.json(noReadme);
    return HttpResponse.json(readme);
  }),
  http.put(`${README_PATH}*`, () => new HttpResponse(null, { status: 204 })),
  http.delete(`${README_PATH}*`, () => new HttpResponse(null, { status: 204 })),
  http.post(`${README_IMAGES_PATH}*`, async ({ request, cookies }) => {
    const { type, size } = await request.blob();
    await delay(UPLOAD_MS);
    if (!IMAGE_TYPES.includes(type))
      return refused(400, "image_type", "Use a PNG, JPEG, GIF or WebP image");
    if (size > IMAGE_MAX_BYTES)
      return refused(400, "image_too_large", "An image can be up to 2 MB");
    if (cookies[SESSION_COOKIE] === FULL_USER)
      return refused(409, "image_quota", "This repository's images are full");
    return HttpResponse.json(readmeImage, { status: 201 });
  }),
  http.get(
    `${README_IMAGES_PATH}*`,
    () =>
      new HttpResponse(readmeImageSvg, {
        headers: { "Content-Type": "image/svg+xml" },
      }),
  ),
  http.get(`${IMAGE_PATH}*`, ({ request, cookies }) => {
    const url = new URL(request.url);
    const name = url.pathname.slice(IMAGE_PATH.length);
    const { ref } = Object.fromEntries(url.searchParams);
    if (name !== repo.name || ![image.digest, ...image.tags].includes(ref))
      return notFound();
    return HttpResponse.json({
      ...image,
      stale: cookies[SESSION_COOKIE] === OFFLINE_USER,
    });
  }),
  http.get("/api/activity", ({ request, cookies }) => {
    const query = Object.fromEntries(new URL(request.url).searchParams);
    const user = cookies[SESSION_COOKIE];
    const start = Number(query.before ?? 0);
    const end = start + ACTIVITY_PAGE;
    const rows = activity.items.filter(
      ({ repo: name, tag, digest, action }) =>
        user !== EMPTY_USER &&
        name.includes(query.q.toLowerCase()) &&
        (!query.repo || name === query.repo) &&
        (!query.tag || (tag ? tag === query.tag : digest === image.digest)) &&
        (!query.action || action === query.action),
    );
    return HttpResponse.json({
      items: rows
        .slice(start, end)
        .map((row) =>
          user === member.username
            ? { ...row, actor: hidePuller(row), unexpected: null }
            : row,
        ),
      next: end < rows.length ? String(end) : null,
    });
  }),
  http.get(ACCOUNTS_PATH, async ({ cookies }) => {
    if (cookies[SESSION_COOKIE] === SLOW_USER) await delay("infinite");
    if (cookies[SESSION_COOKIE] === BROKEN_USER)
      return HttpResponse.json(
        { code: "internal", message: "Something went wrong" },
        { status: 500 },
      );
    return HttpResponse.json(accounts);
  }),
  http.post(ACCOUNTS_PATH, async ({ request }) => {
    const { username } = (await request.json()) as Pick<Account, "username">;
    if (accounts.some((account) => account.username === username))
      return HttpResponse.json(
        { code: "username_taken", message: "That username is taken" },
        { status: 409 },
      );
    return HttpResponse.json(
      { username, password: NEW_PASSWORD },
      { status: 201 },
    );
  }),
  http.post(`${ACCOUNTS_PATH}/:username/password`, ({ params }) =>
    HttpResponse.json({ username: params.username, password: NEW_PASSWORD }),
  ),
  http.delete(
    `${ACCOUNTS_PATH}/:username`,
    () => new HttpResponse(null, { status: 204 }),
  ),
  http.post("/api/auth/password", async ({ request }) => {
    const { currentPassword } = (await request.json()) as {
      currentPassword: string;
    };
    if (currentPassword !== RIGHT_PASSWORD) return wrongPassword();
    return new HttpResponse(null, { status: 204 });
  }),
  http.post("/api/auth/confirm", async ({ request }) => {
    const { password } = (await request.json()) as { password: string };
    if (password !== RIGHT_PASSWORD) return wrongPassword();
    await cookieStore.set({
      name: CONFIRMED_COOKIE,
      value: "1",
      expires: Date.now() + CONFIRM_MS,
      sameSite: "strict",
    });
    return new HttpResponse(null, { status: 204 });
  }),
  http.post(`${PASSKEY_PATH}/register/options`, ({ cookies }) => {
    if (!cookies[CONFIRMED_COOKIE])
      return HttpResponse.json(
        { code: "password_required", message: "Enter your password first" },
        { status: 403 },
      );
    return HttpResponse.json(creationOptions(cookies[SESSION_COOKIE]));
  }),
  http.post(`${PASSKEY_PATH}/register`, () =>
    HttpResponse.json(passkeyAdded, { status: 201 }),
  ),
  http.post(`${PASSKEY_PATH}/login/options`, () =>
    HttpResponse.json(requestOptions),
  ),
  http.post(`${PASSKEY_PATH}/login`, () => LOGIN[RIGHT_PASSWORD](me.username)),
  http.get(PASSKEYS_PATH, ({ cookies }) =>
    HttpResponse.json(
      cookies[SESSION_COOKIE] === member.username ? memberPasskeys : passkeys,
    ),
  ),
  http.patch(
    `${PASSKEYS_PATH}/:id`,
    () => new HttpResponse(null, { status: 204 }),
  ),
  http.delete(
    `${PASSKEYS_PATH}/:id`,
    () => new HttpResponse(null, { status: 204 }),
  ),
  http.delete(`${TAGS_PATH}*`, () => new HttpResponse(null, { status: 204 })),
  http.delete(`${IMAGE_PATH}*`, ({ request, cookies }) => {
    const { searchParams } = new URL(request.url);
    const expect = searchParams.get("expect")?.split(",") ?? [];
    if (cookies[SESSION_COOKIE] === CHANGED_USER && !expect.includes(NEW_TAG))
      return HttpResponse.json(
        { ...tagsChanged, tags: [...expect, NEW_TAG] },
        { status: 409 },
      );
    return new HttpResponse(null, { status: 204 });
  }),
];
