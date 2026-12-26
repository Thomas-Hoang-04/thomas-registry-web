import { expect, test } from "@playwright/test";
import { violations } from "./axe";
import { DESKTOP, open, PHONE, SCREENS, signIn } from "./hub";

for (const colorScheme of ["light", "dark"] as const)
  for (const viewport of [DESKTOP, PHONE])
    test.describe(`${colorScheme}, ${viewport.width} px`, () => {
      test.use({ colorScheme, viewport });

      test("sign in", async ({ page }) => {
        await open(page, "/en/login");
        expect(await violations(page)).toEqual([]);
      });

      for (const [name, path] of Object.entries(SCREENS))
        test(name, async ({ page }) => {
          await signIn(page);
          await open(page, `/en${path}`);
          expect(await violations(page)).toEqual([]);
        });
    });
