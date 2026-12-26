import { expect, test } from "@playwright/test";
import { violations } from "./axe";
import { open, SCREENS, signIn } from "./hub";

const OUTSIDE_LANDMARKS = "region:";
const FORMATS = { "HTML page": "html", PDF: "pdf", CSV: "csv", JSON: "json" };

for (const colorScheme of ["light", "dark"] as const)
  test.describe(colorScheme, () => {
    test.use({ colorScheme });

    test("each report format downloads from the menu", async ({ page }) => {
      await signIn(page);
      await open(page, `/en${SCREENS.image}`);
      const opener = page.getByRole("button", { name: "Report", exact: true });
      await opener.click();
      const found = await violations(page);
      expect(
        found.filter((violation) => !violation.startsWith(OUTSIDE_LANDMARKS)),
      ).toEqual([]);
      await page.keyboard.press("Escape");
      for (const [name, ending] of Object.entries(FORMATS)) {
        await opener.click();
        const download = page.waitForEvent("download");
        await page.getByRole("menuitem", { name }).click();
        expect((await download).suggestedFilename()).toBe(
          `security-report-notiguide-backend-2.3.0.${ending}`,
        );
      }
    });
  });
