import { expect, test } from "@playwright/test";
import { violations } from "./axe";
import { open, SCREENS, signIn } from "./hub";

const MAX_TABS = 30;

const DIALOGS: Record<string, [path: string, button: string]> = {
  "Add user": [SCREENS.users, "Add user"],
  "Reset password": [SCREENS.users, "Reset password for minh"],
  "Remove user": [SCREENS.users, "Remove minh"],
  "Reset two-step": [
    SCREENS.users,
    "Reset multi-factor authentication for lan",
  ],
  "Add system account": [SCREENS.users, "Add system account"],
  "Set up the app": [SCREENS["sign-in settings"], "Set up"],
  "New recovery codes": [SCREENS["sign-in settings"], "Generate new codes"],
  "New token": [SCREENS.tokens, "New token"],
  "Revoke token": [SCREENS.tokens, "Revoke Workstation"],
  "Custom rule": [SCREENS["tag cleanup"], "Add custom rule"],
};

for (const colorScheme of ["light", "dark"] as const)
  test.describe(colorScheme, () => {
    test.use({ colorScheme });

    for (const [name, [path, button]] of Object.entries(DIALOGS))
      test(name, async ({ page }) => {
        await signIn(page);
        await open(page, `/en${path}`);
        const opener = page.getByRole("button", { name: button, exact: true });
        await opener.click();
        const dialog = page
          .getByRole("dialog")
          .or(page.getByRole("alertdialog"));
        const hasFocus = dialog.locator(":focus");
        await expect(dialog).toBeVisible();
        expect(await violations(page)).toEqual([]);
        for (let i = 0; i < MAX_TABS; i++) {
          await page.keyboard.press("Tab");
          await expect(hasFocus).toHaveCount(1);
        }
        await page.keyboard.press("Escape");
        await expect(dialog).toBeHidden();
        await expect(opener).toBeFocused();
      });
  });
