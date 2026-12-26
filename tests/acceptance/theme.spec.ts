import { expect, type Page, test } from "@playwright/test";
import { open, signIn } from "./hub";

const CHOICES = ["Light", "Dark", "System"];

const dark = (page: Page) =>
  page.evaluate(() => document.documentElement.classList.contains("dark"));

test.beforeEach(async ({ page }) => {
  await signIn(page);
  await page.emulateMedia({ colorScheme: "light" });
  await open(page, "/en");
});

async function choose(page: Page, name: string) {
  await page.getByRole("button", { name: "Theme" }).click();
  await page.getByRole("menuitemradio", { name }).click();
}

test("each choice applies at once and survives a reload", async ({ page }) => {
  for (const name of CHOICES) {
    await choose(page, name);
    await expect.poll(() => dark(page)).toBe(name === "Dark");
    await page.reload({ waitUntil: "commit" });
    await page.waitForFunction(() => document.body);
    expect(await dark(page)).toBe(name === "Dark");
  }
});

test("System follows the device while the page is open", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "dark" });
  await expect.poll(() => dark(page)).toBe(true);
  await page.emulateMedia({ colorScheme: "light" });
  await expect.poll(() => dark(page)).toBe(false);
});

test("the menu works by keyboard", async ({ page }) => {
  const button = page.getByRole("button", { name: "Theme" });
  const item = (name: string) => page.getByRole("menuitemradio", { name });
  await button.focus();
  await page.keyboard.press("Enter");
  await expect(item("System")).toBeChecked();
  await item("Light").press("ArrowDown");
  await expect(item("Dark")).toBeFocused();
  await page.keyboard.press("Enter");
  await expect.poll(() => dark(page)).toBe(true);
  await expect(button).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(item("Dark")).toBeChecked();
  await page.keyboard.press("Escape");
  await expect(item("Dark")).toBeHidden();
});
