import type { Page } from "@playwright/test";
import { FIXTURE_NOW, repo } from "@/mocks/fixtures";

const SESSION_COOKIE = "__Host-session";
const DEV_TOOLS = "nextjs-portal";
const REPO = `/r/${repo.name}`;

export const SCREENS = {
  overview: "",
  repositories: "/repos",
  "repository overview": REPO,
  "repository tags": `${REPO}/-/tags`,
  image: `${REPO}/-/tags/2.3.0`,
  "repository activity": `${REPO}/-/activity`,
  "repository cleanup": `${REPO}/-/cleanup`,
  activity: "/activity",
  users: "/accounts",
  account: "/settings/account",
  "sign-in settings": "/settings/sign-in",
  tokens: "/settings/tokens",
  "tag cleanup": "/settings/retention",
  "security checks": "/settings/scanner",
};

export const DESKTOP = { width: 1280, height: 900 };
export const PHONE = { width: 390, height: 844 };

export async function signIn(page: Page, username = "thomas") {
  await page.context().addCookies([
    {
      name: SESSION_COOKIE,
      value: username,
      domain: "localhost",
      path: "/",
      secure: true,
    },
  ]);
}

export async function open(page: Page, path: string) {
  await page.clock.setFixedTime(FIXTURE_NOW);
  await page.goto(path);
  await page.waitForLoadState("networkidle");
  await page.locator(DEV_TOOLS).evaluateAll((tools) => {
    for (const tool of tools) tool.remove();
  });
}
