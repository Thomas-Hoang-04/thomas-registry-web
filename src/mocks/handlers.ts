import { delay, HttpResponse, http } from "msw";
import type { LoginRequest } from "@/features/auth/api";
import type {
  AccessToken,
  Account,
  ActivityRow,
  Me,
  Mfa,
  NewToken,
  Overview,
  Passkey,
  RepoRule,
  RepoSummary,
  RepoTag,
  RuleFields,
} from "@/types/api";
import {
  accounts,
  activity,
  appMfa,
  creationOptions,
  FIXTURE_NOW,
  gcDryRun,
  gcFailed,
  health,
  healthDown,
  image,
  me,
  member,
  memberMfa,
  memberNoReadme,
  memberPasskeys,
  memberRepo,
  mfa,
  mfaLogin,
  NEW_PASSWORD,
  NEW_SECRET,
  NEW_TOKEN,
  noReadme,
  olderRepos,
  oldTokens,
  overview,
  passkeyAdded,
  passkeys,
  readme,
  readmeImage,
  readmeImageSvg,
  recoveryCodes,
  repo,
  repos,
  requestOptions,
  retention,
  signature,
  tagsChanged,
  tokens,
  totpSetup,
} from "./fixtures";
import {
  moreAccounts,
  moreImages,
  moreRemovals,
  moreRules,
  moreTags,
  moreTokens,
} from "./more";
import { removals } from "./removals";
import { ask, scanOf, scansOf } from "./scans";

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
const SYSTEM_PATH = "/api/system-accounts";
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

const MEMBER_ON_USER = "lan";
const NO_PASSKEY_USER = "nopasskey";
const SETUP_USER = "setup";
const LOW_USER = "low";
const APP_USER = "app";
const TWO_STEP_COOKIE = "hub-two-step";
const TOKENS_PATH = "/api/tokens";
const EXPIRED_USER = "expired";
const TOKEN_NAME_MAX = 64;
const RETENTION_PATH = "/api/retention";
const PREVIEW_PATH = "/api/retention-preview/";
const LIVE_USER = "live";
const CLEAN_USER = "clean";
const SCANS_PATH = "/api/scans";
const SCAN_PATH = `${SCANS_PATH}/`;

const CUSTOM_RULES_BY_USER: Record<string, RepoRule[]> = {
  [EMPTY_USER]: [],
  [MORE_USER]: moreRules,
  [LIVE_USER]: [...retention.repos, { ...retention.repos[0], name: repo.name }],
};

const TOKENS_BY_USER: Record<string, AccessToken[]> = {
  [EMPTY_USER]: [],
  [MORE_USER]: moreTokens,
  [EXPIRED_USER]: [...tokens, ...oldTokens],
};

const ME_BY_USER: Record<string, (setUp: boolean) => Me> = {
  [member.username]: (setUp) => ({ ...member, twoStep: setUp }),
  [MEMBER_ON_USER]: () => ({
    ...member,
    username: MEMBER_ON_USER,
    twoStep: true,
  }),
  [NO_PASSKEY_USER]: (setUp) => ({
    ...member,
    username: NO_PASSKEY_USER,
    passkeyCount: 0,
    twoStep: setUp,
  }),
  [SETUP_USER]: (setUp) => ({
    ...me,
    mfaSetupRequired: !setUp,
    twoStep: setUp,
  }),
};

const memberMfaOn: Mfa = {
  ...memberMfa,
  enabled: true,
  recoveryCodesLeft: 10,
  defaultMethod: "passkey",
};

const MFA_BY_USER: Record<string, (setUp: boolean) => Mfa> = {
  [member.username]: (setUp) => (setUp ? memberMfaOn : memberMfa),
  [MEMBER_ON_USER]: () => memberMfaOn,
  [NO_PASSKEY_USER]: (setUp) => ({
    ...(setUp ? memberMfaOn : memberMfa),
    totpSince: setUp ? appMfa.totpSince : null,
    passkeyCount: 0,
    defaultMethod: setUp ? "totp" : null,
  }),
  [LOW_USER]: () => ({ ...mfa, recoveryCodesLeft: 2 }),
  [APP_USER]: () => appMfa,
  [SETUP_USER]: (setUp) => ({
    ...mfa,
    enabled: setUp,
    recoveryCodesLeft: setUp ? 10 : 0,
    defaultMethod: setUp ? "passkey" : null,
  }),
};

const PASSKEYS_BY_USER: Record<string, Passkey[]> = {
  [member.username]: memberPasskeys,
  [NO_PASSKEY_USER]: [],
};

const GC_BY_USER: Record<string, Overview["gc"]> = {
  [DRY_RUN_USER]: gcDryRun,
  [GC_FAILED_USER]: gcFailed,
};

const ATTENTION_BY_USER: Record<string, Overview["needsAttention"]> = {
  [CLEAN_USER]: [],
  [MORE_USER]: moreImages,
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

function meOf(cookies: Record<string, string>) {
  const user = ME_BY_USER[cookies[SESSION_COOKIE]];
  return user ? user(Boolean(cookies[TWO_STEP_COOKIE])) : me;
}

function mfaOf(cookies: Record<string, string>) {
  const user = MFA_BY_USER[cookies[SESSION_COOKIE]];
  return user ? user(Boolean(cookies[TWO_STEP_COOKIE])) : mfa;
}

function passwordFirst() {
  return refused(403, "password_required", "Enter your password first");
}

async function confirmed() {
  await cookieStore.set({
    name: CONFIRMED_COOKIE,
    value: "1",
    expires: Date.now() + CONFIRM_MS,
    sameSite: "strict",
  });
  return new HttpResponse(null, { status: 204 });
}

async function newCodes(codes: string[] | null) {
  await cookieStore.set({
    name: TWO_STEP_COOKIE,
    value: "1",
    sameSite: "strict",
  });
  return HttpResponse.json({ recoveryCodes: codes });
}

function fromNow(date: string) {
  return new Date(
    Date.parse(date) + Date.now() - FIXTURE_NOW.getTime(),
  ).toISOString();
}

function tokensNow(list: AccessToken[]) {
  return list.map((token) => ({
    ...token,
    createdAt: fromNow(token.createdAt),
    expiresAt: token.expiresAt && fromNow(token.expiresAt),
    lastUsedAt: token.lastUsedAt && fromNow(token.lastUsedAt),
  }));
}

function customRules(cookies: Record<string, string>) {
  return CUSTOM_RULES_BY_USER[cookies[SESSION_COOKIE]] ?? retention.repos;
}

function tagsOf(user: string, tags: RepoTag[]) {
  if (user === SIGNED_USER) return [...tags, signature];
  return user === MORE_USER ? moreTags : tags;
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
  http.get(MFA_PATH, ({ cookies }) => HttpResponse.json(mfaOf(cookies))),
  http.delete(MFA_PATH, async ({ cookies }) => {
    if (!cookies[CONFIRMED_COOKIE]) return passwordFirst();
    if (mfaOf(cookies).required)
      return refused(
        403,
        "mfa_required",
        "Admins need multi-factor authentication",
      );
    await cookieStore.delete(TWO_STEP_COOKIE);
    return new HttpResponse(null, { status: 204 });
  }),
  http.put(
    `${MFA_PATH}/default`,
    () => new HttpResponse(null, { status: 204 }),
  ),
  http.post(`${MFA_PATH}/totp/setup`, ({ cookies }) =>
    cookies[CONFIRMED_COOKIE] ? HttpResponse.json(totpSetup) : passwordFirst(),
  ),
  http.post(`${MFA_PATH}/totp/enable`, async ({ request, cookies }) => {
    if (!cookies[CONFIRMED_COOKIE]) return passwordFirst();
    const { code } = (await request.json()) as { code: string };
    if (code !== RIGHT_CODES.totp)
      return refused(400, "mfa_failed", "That code didn't work");
    return newCodes(mfaOf(cookies).enabled ? null : recoveryCodes);
  }),
  http.delete(`${MFA_PATH}/totp`, ({ cookies }) =>
    cookies[CONFIRMED_COOKIE]
      ? new HttpResponse(null, { status: 204 })
      : passwordFirst(),
  ),
  http.post(`${MFA_PATH}/recovery-codes`, ({ cookies }) =>
    cookies[CONFIRMED_COOKIE] ? newCodes(recoveryCodes) : passwordFirst(),
  ),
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
    await cookieStore.delete(TWO_STEP_COOKIE);
    return new HttpResponse(null, { status: 204 });
  }),
  http.get("/api/auth/me", ({ cookies }) => HttpResponse.json(meOf(cookies))),
  http.get("/api/system/health", ({ cookies }) =>
    HttpResponse.json(
      cookies[SESSION_COOKIE] === OFFLINE_USER ? healthDown : health,
    ),
  ),
  http.get("/api/overview", ({ cookies }) =>
    HttpResponse.json({
      ...overview,
      gc: GC_BY_USER[cookies[SESSION_COOKIE]] ?? overview.gc,
      needsAttention:
        ATTENTION_BY_USER[cookies[SESSION_COOKIE]] ?? overview.needsAttention,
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
      tags: tagsOf(user, shown.tags),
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
    return HttpResponse.json(
      cookies[SESSION_COOKIE] === MORE_USER ? moreAccounts : accounts,
    );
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
  http.post(
    `${ACCOUNTS_PATH}/:username/mfa-reset`,
    () => new HttpResponse(null, { status: 204 }),
  ),
  http.post(SYSTEM_PATH, async ({ request }) => {
    const { username } = (await request.json()) as Pick<Account, "username">;
    if (accounts.some((account) => account.username === username))
      return refused(409, "username_taken", "That username is taken");
    return HttpResponse.json({ username, secret: NEW_SECRET }, { status: 201 });
  }),
  http.put(
    `${SYSTEM_PATH}/:username`,
    () => new HttpResponse(null, { status: 204 }),
  ),
  http.post(`${SYSTEM_PATH}/:username/secret`, ({ params }) =>
    HttpResponse.json({ username: params.username, secret: NEW_SECRET }),
  ),
  http.delete(
    `${SYSTEM_PATH}/:username`,
    () => new HttpResponse(null, { status: 204 }),
  ),
  http.get(TOKENS_PATH, async ({ cookies }) => {
    const user = cookies[SESSION_COOKIE];
    if (user === SLOW_USER) await delay("infinite");
    if (user === BROKEN_USER)
      return refused(500, "internal", "Something went wrong");
    return HttpResponse.json(tokensNow(TOKENS_BY_USER[user] ?? tokens));
  }),
  http.post(TOKENS_PATH, async ({ request, cookies }) => {
    const { name } = (await request.json()) as NewToken;
    if (name.length === 0 || name.length > TOKEN_NAME_MAX)
      return refused(400, "token_name_invalid", "Use 1–64 characters");
    if (tokens.some((token) => token.name === name))
      return refused(400, "token_name_taken", "That name is taken");
    if (!cookies[CONFIRMED_COOKIE]) return passwordFirst();
    return HttpResponse.json(
      { id: "new", name, token: NEW_TOKEN },
      { status: 201 },
    );
  }),
  http.delete(
    `${TOKENS_PATH}/:id`,
    () => new HttpResponse(null, { status: 204 }),
  ),
  http.get(RETENTION_PATH, ({ cookies }) => {
    const user = cookies[SESSION_COOKIE];
    if (user === BROKEN_USER)
      return refused(500, "internal", "Something went wrong");
    return HttpResponse.json({
      default: {
        ...retention.default,
        mode: user === LIVE_USER ? "live" : "preview",
      },
      repos: customRules(cookies),
    });
  }),
  http.put(
    `${RETENTION_PATH}/*`,
    () => new HttpResponse(null, { status: 204 }),
  ),
  http.delete(
    `${RETENTION_PATH}/*`,
    () => new HttpResponse(null, { status: 204 }),
  ),
  http.post(`${PREVIEW_PATH}*`, async ({ request, cookies }) => {
    const scope = new URL(request.url).pathname.slice(PREVIEW_PATH.length);
    const rule = (await request.json()) as RuleFields;
    const removed =
      cookies[SESSION_COOKIE] === MORE_USER
        ? moreRemovals
        : removals(scope, rule, customRules(cookies));
    return HttpResponse.json(
      removed.map((row) => ({ ...row, pushedAt: fromNow(row.pushedAt) })),
    );
  }),
  http.get(SCANS_PATH, ({ cookies }) => {
    const user = cookies[SESSION_COOKIE];
    if (user === BROKEN_USER)
      return refused(500, "internal", "Something went wrong");
    const found = scansOf(user);
    return HttpResponse.json({
      ...found,
      dbUpdatedAt: found.dbUpdatedAt && fromNow(found.dbUpdatedAt),
      recent: found.recent.map((check) => ({
        ...check,
        finishedAt: fromNow(check.finishedAt),
      })),
    });
  }),
  http.get(`${SCAN_PATH}*`, ({ request, cookies }) => {
    const url = new URL(request.url);
    const user = cookies[SESSION_COOKIE];
    if (user === BROKEN_USER)
      return refused(500, "internal", "Something went wrong");
    if (url.pathname.slice(SCAN_PATH.length) !== repo.name) return notFound();
    const found = scanOf(url.searchParams.get("digest"), user);
    if (!found) return notFound();
    return HttpResponse.json({
      ...found,
      scannedAt: found.scannedAt && fromNow(found.scannedAt),
      dbUpdatedAt: found.dbUpdatedAt && fromNow(found.dbUpdatedAt),
    });
  }),
  http.post(`${SCAN_PATH}*`, ({ request }) => {
    const { digest, tag } = Object.fromEntries(
      new URL(request.url).searchParams,
    );
    ask(digest, tag);
    return new HttpResponse(null, { status: 202 });
  }),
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
    return confirmed();
  }),
  http.post("/api/auth/confirm/passkey/options", () =>
    HttpResponse.json(requestOptions),
  ),
  http.post("/api/auth/confirm/passkey", () => confirmed()),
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
  http.get(PASSKEYS_PATH, async ({ cookies }) => {
    const user = cookies[SESSION_COOKIE];
    if (user === SLOW_USER) await delay("infinite");
    if (user === BROKEN_USER)
      return HttpResponse.json(
        { code: "internal", message: "Something went wrong" },
        { status: 500 },
      );
    return HttpResponse.json(PASSKEYS_BY_USER[user] ?? passkeys);
  }),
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
