import { expect, test } from "@playwright/test";
import { violations } from "./axe";
import { open, PHONE, SCREENS, signIn } from "./hub";

const NARROW = { width: 360, height: 844 };
const TABBED = [SCREENS["repository tags"], SCREENS.account];

test.beforeEach(({ page }) => signIn(page));

test.describe("360 px", () => {
  test.use({ viewport: NARROW });

  for (const path of TABBED)
    test(`the Vietnamese tabs fit on one line: ${path}`, async ({ page }) => {
      await open(page, `/vi${path}`);
      const lines = await page
        .locator("main nav a > span:visible")
        .evaluateAll((labels) =>
          labels.map((label) => label.getClientRects().length),
        );
      expect(lines.length).toBeGreaterThan(0);
      expect(new Set(lines)).toEqual(new Set([1]));
    });
});

test.describe("390 px", () => {
  test.use({ viewport: PHONE });

  test("platform rows open under their tag's card", async ({ page }) => {
    await open(page, `/en${SCREENS["repository tags"]}`);
    await expect(page.locator("main table:visible")).toHaveCount(0);
    const card = page.getByRole("listitem").filter({ hasText: "2.3.0" });
    await card.getByRole("button", { name: "Show platforms" }).click();
    await expect(card.locator("+ li")).toContainText("linux/amd64");
  });

  test("long values wrap inside their pills", async ({ page }) => {
    await open(page, `/en${SCREENS.image}`);
    const pills = page.locator("main dd code");
    expect(await pills.count()).toBeGreaterThan(0);
    expect(
      await pills.evaluateAll((codes) =>
        codes
          .filter(({ scrollWidth, clientWidth }) => scrollWidth > clientWidth)
          .map(({ textContent }) => textContent),
      ),
    ).toEqual([]);
  });

  test("the menu sheet", async ({ page }) => {
    await open(page, "/en");
    await page.getByRole("button", { name: "Menu" }).click();
    await expect(page.getByRole("navigation", { name: "Main" })).toBeVisible();
    expect(await violations(page)).toEqual([]);
    await page.getByRole("link", { name: "Activity", exact: true }).click();
    await expect(page.getByRole("navigation", { name: "Main" })).toBeHidden();
  });
});
