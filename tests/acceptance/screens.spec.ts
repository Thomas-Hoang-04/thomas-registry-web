import { expect, type Page, test } from "@playwright/test";
import en from "@/messages/en.json";
import vi from "@/messages/vi.json";
import { open, SCREENS, signIn } from "./hub";

const WIDTHS = [1280, 390, 360];
const HEIGHT = 844;
const README = '[aria-label="README"]';

type Messages = { [key: string]: string | Messages };

function texts(messages: Messages): string[] {
  return Object.values(messages).flatMap((value) =>
    typeof value === "string" ? value : texts(value),
  );
}

const VIETNAMESE = new Set(texts(vi));
const ENGLISH_ONLY = texts(en).filter((text) => !VIETNAMESE.has(text));

function shown(page: Page) {
  return page.evaluate((readme) => {
    document.querySelector(readme)?.remove();
    const words: (string | null)[] = [];
    const nodes = document.createTreeWalker(
      document.body,
      NodeFilter.SHOW_TEXT,
    );
    while (nodes.nextNode()) words.push(nodes.currentNode.textContent);
    for (const element of document.querySelectorAll("*"))
      for (const name of ["aria-label", "placeholder", "title", "alt"])
        words.push(element.getAttribute(name));
    return words.flatMap((word) => word?.trim() || []);
  }, README);
}

for (const locale of ["en", "vi"])
  for (const width of WIDTHS)
    test.describe(`${locale}, ${width} px`, () => {
      test.use({ viewport: { width, height: HEIGHT } });

      for (const [name, path] of Object.entries(SCREENS))
        test(name, async ({ page }) => {
          const problems: string[] = [];
          page.on("console", (message) => {
            if (["error", "warning"].includes(message.type()))
              problems.push(message.text());
          });
          page.on("pageerror", (error) => problems.push(error.message));
          await signIn(page);
          await open(page, `/${locale}${path}`);
          expect(problems).toEqual([]);
          expect(
            await page.evaluate(() => document.documentElement.scrollWidth),
          ).toBeLessThanOrEqual(width);
          if (locale === "vi") {
            const words = new Set(await shown(page));
            expect(ENGLISH_ONLY.filter((text) => words.has(text))).toEqual([]);
          }
        });
    });
