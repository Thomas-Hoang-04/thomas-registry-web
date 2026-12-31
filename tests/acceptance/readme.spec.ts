import { expect, test } from "@playwright/test";
import { violations } from "./axe";
import { open, SCREENS, signIn } from "./hub";

const BADGE = "https://img.shields.io/badge/Kotlin-7F52FF";
const OTHER = "https://example.org/pixel.png";
const CENTER = 'align="center"';
const SVG =
  '<svg xmlns="http://www.w3.org/2000/svg" width="60" height="20"><rect width="60" height="20"/></svg>';
const README = `
<p ${CENTER}><img alt="Kotlin" src="${BADGE}"></p>

![Pixel](${OTHER})

<details><summary>More</summary>

Hidden **text**

</details>

> [!CAUTION]
> Mind the gap.

\`\`\`mermaid
flowchart LR
  A["<svg onload=window.ran=1>"] --> B
\`\`\`

\`\`\`mermaid
flowchart LR
  Broken -->
\`\`\`

<script>window.ran = 2</script>
`;

for (const colorScheme of ["light", "dark"] as const)
  test.describe(colorScheme, () => {
    test.use({ colorScheme });

    test("HTML, a badge, an alert and diagrams in a README", async ({
      page,
    }) => {
      await page
        .context()
        .route(BADGE, (route) =>
          route.fulfill({ contentType: "image/svg+xml", body: SVG }),
        );
      await signIn(page);
      await open(page, `/en${SCREENS["repository overview"]}`);
      await page.getByRole("button", { name: "Edit", exact: true }).click();
      await page.getByLabel("README text").fill(README);
      await page.getByRole("button", { name: "Preview" }).click();

      const badge = page.getByRole("img", { name: "Kotlin" });
      await expect(badge).toHaveJSProperty("naturalWidth", 60);
      await expect(
        page.getByText("1 image links to other sites"),
      ).toBeVisible();
      const diagram = page.getByRole("img", { name: "Diagram" });
      await expect(diagram).toHaveCount(1);
      await expect(diagram).not.toHaveJSProperty("naturalWidth", 0);
      await expect(
        page.getByText("flowchart LR Broken -->", { exact: true }),
      ).toBeVisible();
      await expect(page.getByText("Caution", { exact: true })).toBeVisible();
      await expect(page.getByText("Hidden text")).toBeHidden();
      await page.getByText("More", { exact: true }).click();
      await expect(page.getByText("Hidden text")).toBeVisible();
      expect(await page.evaluate(() => "ran" in window)).toBe(false);
      expect(await violations(page)).toEqual([]);
    });
  });
