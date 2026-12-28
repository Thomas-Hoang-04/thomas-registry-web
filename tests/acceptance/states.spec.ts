import { expect, test } from "@playwright/test";
import { violations } from "./axe";
import { open, SCREENS, signIn } from "./hub";

const STATES: Record<string, string[]> = {
  [SCREENS.overview]: [
    "offline",
    "empty",
    "dryrun",
    "gcfailed",
    "minh",
    "more",
  ],
  [SCREENS.repositories]: ["empty", "more"],
  [SCREENS["repository overview"]]: ["noreadme", "minh"],
  [SCREENS["repository tags"]]: ["signed", "minh", "more"],
  [SCREENS.image]: ["minh", "empty", "scannerdown", "more"],
  [SCREENS["repository cleanup"]]: ["live"],
  [SCREENS.activity]: ["empty"],
  [SCREENS.users]: ["minh", "more"],
  [SCREENS["sign-in settings"]]: ["setup", "low", "app", "nopasskey", "lan"],
  [SCREENS.tokens]: ["empty", "expired", "more"],
  [SCREENS["tag cleanup"]]: ["live", "empty", "more"],
  [SCREENS["security checks"]]: ["empty", "scannerdown", "more"],
  "/nothing": ["thomas"],
};

const FAILED = [
  SCREENS.users,
  SCREENS["sign-in settings"],
  SCREENS.tokens,
  SCREENS["tag cleanup"],
  SCREENS["security checks"],
];
const RETRIES_MS = 15_000;

for (const colorScheme of ["light", "dark"] as const)
  test.describe(colorScheme, () => {
    test.use({ colorScheme });

    for (const [path, users] of Object.entries(STATES))
      for (const user of users)
        test(`${path || "/"} as ${user}`, async ({ page }) => {
          await signIn(page, user);
          await open(page, `/en${path}`);
          expect(await violations(page)).toEqual([]);
        });

    for (const path of FAILED)
      test(`${path} fails to load`, async ({ page }) => {
        await signIn(page, "broken");
        await open(page, `/en${path}`);
        await expect(
          page.getByRole("button", { name: "Try again" }),
        ).toBeVisible({ timeout: RETRIES_MS });
        expect(await violations(page)).toEqual([]);
      });

    test("a wrong password, then the second step", async ({ page }) => {
      await open(page, "/en/login");
      const password = page.getByRole("textbox", { name: "Password" });
      const submit = page.getByRole("button", { name: "Sign in", exact: true });
      await page.getByLabel("Username").fill("thomas");
      await password.fill("wrong");
      await submit.click();
      await expect(page.getByText("Wrong username or password")).toBeVisible();
      expect(await violations(page)).toEqual([]);
      await password.fill("twostep");
      await submit.click();
      await expect(page.getByText("Enter the 6-digit code")).toBeVisible();
      expect(await violations(page)).toEqual([]);
    });
  });
