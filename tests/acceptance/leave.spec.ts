import { expect, type Page, test } from "@playwright/test";
import { repo } from "@/mocks/fixtures";
import { open, SCREENS, signIn } from "./hub";

const EDITS: Record<
  string,
  [
    from: string,
    link: string,
    losing: string,
    edit: (page: Page) => Promise<void>,
  ]
> = {
  "a cleanup rule": [
    SCREENS.account,
    "Tag cleanup",
    "Your changes to the rule will be lost.",
    (page) => page.getByLabel("Always keep the newest").fill("7"),
  ],
  "a repository's cleanup rule": [
    SCREENS["repository tags"],
    "Tag cleanup",
    "Your changes to the rule will be lost.",
    (page) => page.getByRole("button", { name: "Custom", exact: true }).click(),
  ],
  "a README": [
    SCREENS.repositories,
    repo.name,
    "Your changes to the README will be lost.",
    async (page) => {
      await page.getByRole("button", { name: "Edit", exact: true }).click();
      await page.getByLabel("README text").fill("Not saved yet");
    },
  ],
};

const WAYS: Record<string, (page: Page) => Promise<void>> = {
  Back: (page) => page.evaluate(() => history.back()),
  "A link": (page) =>
    page.getByRole("link", { name: "Activity" }).first().click(),
};

for (const [what, [from, link, losing, edit]] of Object.entries(EDITS))
  for (const [way, leave] of Object.entries(WAYS))
    test(`${way} asks before it drops ${what}`, async ({ page }) => {
      await signIn(page);
      await open(page, `/en${from}`);
      await page.getByRole("link", { name: link, exact: true }).click();
      await edit(page);
      const editing = page.url();
      const question = page.getByRole("alertdialog", {
        name: "Leave without saving?",
      });
      await leave(page);
      await expect(question).toContainText(losing);
      expect(page.url()).toBe(editing);
      await question.getByRole("button", { name: "Stay" }).click();
      await expect(question).toBeHidden();
      await expect(page.getByText("Unsaved changes")).toBeVisible();
      await leave(page);
      await question.getByRole("button", { name: "Leave" }).click();
      await expect(page).toHaveURL(
        `/en${way === "Back" ? from : SCREENS.activity}`,
      );
      await expect(question).toBeHidden();
    });
