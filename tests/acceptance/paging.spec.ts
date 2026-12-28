import { expect, type Page, test } from "@playwright/test";
import { DESKTOP, open, PHONE, SCREENS, signIn } from "./hub";

const PAGED: [path: string, pages: string, rows: number][] = [
  [SCREENS.overview, "Pages: Needs attention", 5],
  [SCREENS.repositories, "Pages", 10],
  [SCREENS["repository tags"], "Pages", 10],
  [SCREENS.image, "Pages: Security issues", 10],
  [SCREENS["repository cleanup"], "Pages: Removed tonight", 5],
  [SCREENS.users, "Pages: People", 10],
  [SCREENS.users, "Pages: System accounts", 10],
  [SCREENS.tokens, "Pages", 10],
  [SCREENS["tag cleanup"], "Pages: Removed tonight", 5],
  [SCREENS["tag cleanup"], "Pages: Custom rules", 10],
  [SCREENS["security checks"], "Pages: Queue", 10],
  [SCREENS["security checks"], "Pages: Recent checks", 10],
];
const PHONE_ROWS = 5;

function pager(page: Page, name: string) {
  const pages = page.getByRole("navigation", { name, exact: true });
  const list = page
    .locator("main .bg-card")
    .filter({ has: pages })
    .or(pages.locator("xpath=preceding-sibling::*[1]"))
    .first();
  return {
    pages,
    rows: list.locator("tbody tr, li").filter({ visible: true }),
  };
}

test.beforeEach(({ page }) => signIn(page, "more"));

for (const [viewport, phone] of [
  [DESKTOP, false],
  [PHONE, true],
] as const)
  test.describe(`${viewport.width} px`, () => {
    test.use({ viewport });

    for (const [path, name, size] of PAGED)
      test(`${path || "/"}, ${name}`, async ({ page }) => {
        await open(page, `/en${path}`);
        const { pages, rows } = pager(page, name);
        await expect(rows).toHaveCount(phone ? PHONE_ROWS : size);
        const first = await rows.first().textContent();
        await pages.getByRole("button", { name: "Next" }).click();
        await expect(pages.getByText("Page 2")).toBeVisible();
        await expect(rows.first()).not.toHaveText(first ?? "");
        await pages.getByRole("button", { name: "Previous" }).click();
        await expect(rows.first()).toHaveText(first ?? "");
      });
  });

test("a new sort goes back to page 1", async ({ page }) => {
  await open(page, `/en${SCREENS["repository tags"]}`);
  const { pages } = pager(page, "Pages");
  await pages.getByRole("button", { name: "Next" }).click();
  await expect(pages.getByText("Page 2")).toBeVisible();
  await page.getByRole("button", { name: "Size", exact: true }).click();
  await expect(pages.getByText("Page 1")).toBeVisible();
});

test("another platform or filter goes back to page 1", async ({ page }) => {
  await open(page, `/en${SCREENS.image}`);
  const { pages } = pager(page, "Pages: Security issues");
  for (const name of ["linux/arm64", "Patch available"]) {
    await pages.getByRole("button", { name: "Next" }).click();
    await expect(pages.getByText("Page 2")).toBeVisible();
    await page.getByRole("button", { name, exact: true }).click();
    await expect(pages.getByText("Page 1")).toBeVisible();
  }
});

test("a double click on Next asks for more rows once", async ({ page }) => {
  let asked = 0;
  page.on("request", (request) => {
    const { pathname, searchParams } = new URL(request.url());
    if (
      request.method() === "GET" &&
      pathname === "/api/repos" &&
      searchParams.get("page") === "2"
    )
      asked++;
  });
  await open(page, `/en${SCREENS.repositories}`);
  const { pages, rows } = pager(page, "Pages");
  const next = pages.getByRole("button", { name: "Next" });
  await next.click();
  await expect(pages.getByText("Page 2")).toBeVisible();
  await next.dblclick();
  await expect(pages.getByText("Page 3")).toBeVisible();
  await expect(rows).toHaveCount(5);
  await expect(next).toBeDisabled();
  expect(asked).toBe(1);
});
