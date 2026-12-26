import { expect, test } from "@playwright/test";
import { open, SCREENS, signIn } from "./hub";

const RING = "3px solid";
const EXTRA_TABS = 5;
const CONTROLS =
  "a[href], button:enabled, input:enabled, textarea:enabled, [tabindex='0']";

for (const [name, path] of Object.entries(SCREENS))
  test(`Tab reaches every control: ${name}`, async ({ page }) => {
    await signIn(page);
    await open(page, `/en${path}`);
    const controls = page
      .locator(CONTROLS)
      .and(page.locator(":not([tabindex='-1'])"))
      .filter({ visible: true });
    const count = await controls.count();
    const noRing = new Set<string>();
    for (let i = 0; i < count + EXTRA_TABS; i++) {
      await page.keyboard.press("Tab");
      const [html, ...outlines] = await page.evaluate(() => {
        const control = document.activeElement as HTMLElement;
        control.dataset.reached = "";
        const outline = (element: Element | null) => {
          const { outlineWidth, outlineStyle } = getComputedStyle(
            element ?? control,
          );
          return `${outlineWidth} ${outlineStyle}`;
        };
        return [
          control === document.body ? "" : control.outerHTML,
          outline(control),
          outline(control.closest("label")),
        ];
      });
      if (html && !outlines.includes(RING)) noRing.add(html);
    }
    expect([...noRing]).toEqual([]);
    expect(
      await controls
        .and(page.locator(":not([data-reached])"))
        .evaluateAll((missed) => missed.map(({ outerHTML }) => outerHTML)),
    ).toEqual([]);
  });

test.describe("reduced motion", () => {
  test.use({ reducedMotion: "reduce" });

  test("the spinner stops", async ({ page }) => {
    await signIn(page);
    await open(page, `/en${SCREENS["security checks"]}`);
    await expect(page.locator("svg.animate-spin").first()).toHaveCSS(
      "animation-name",
      "none",
    );
  });
});
