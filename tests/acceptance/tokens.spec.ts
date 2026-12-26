import { expect, type Locator, test } from "@playwright/test";
import { open, signIn } from "./hub";

type Theme = "light" | "dark";
type Pair = Record<Theme, string>;

const ROUNDING = 1;
const PAGE: Pair = { light: "#e8f2f5", dark: "#021c24" };
const CARD: Pair = {
  light: "rgba(246, 250, 251, 0.72)",
  dark: "rgba(14, 52, 65, 0.5)",
};
const PRIMARY: Pair = {
  light: "oklch(71.5% 0.143 215.221)",
  dark: "oklch(78.9% 0.154 211.53)",
};
const NAV_ACTIVE: Pair = {
  light: "rgba(0, 184, 219, 0.12)",
  dark: "rgba(0, 211, 242, 0.12)",
};
const RING: Pair = {
  light: "rgba(0, 146, 184, 0.6)",
  dark: "rgba(0, 211, 242, 0.5)",
};
const BADGES: Record<string, Pair> = {
  "text-primary-text": {
    light: "oklch(52% 0.105 223.128)",
    dark: "oklch(78.9% 0.154 211.53)",
  },
  "text-success": { light: "#065f46", dark: "#34d399" },
  "text-warning": { light: "#92400e", dark: "#fde047" },
  "text-destructive-text": { light: "#be123c", dark: "#fb7185" },
  "text-info": { light: "#4338ca", dark: "#a5b4fc" },
  "text-muted-foreground": { light: "#526075", dark: "#9db5bf" },
  "text-action": { light: "#9a3412", dark: "#fb923c" },
  "text-platform-arm-text": { light: "#6d28d9", dark: "#c4b5fd" },
  "text-foreground": { light: "#0c1324", dark: "#f1f8fa" },
};

function difference(at: Locator, property: string, token: string) {
  return at.first().evaluate(
    (element, [property, token]) => {
      const brush = document
        .createElement("canvas")
        .getContext("2d") as CanvasRenderingContext2D;
      const paint = (color: string) => {
        brush.clearRect(0, 0, 1, 1);
        brush.fillStyle = color;
        brush.fillRect(0, 0, 1, 1);
        return [...brush.getImageData(0, 0, 1, 1).data];
      };
      const shown = paint(getComputedStyle(element).getPropertyValue(property));
      const wanted = paint(token);
      return Math.max(...shown.map((value, i) => Math.abs(value - wanted[i])));
    },
    [property, token],
  );
}

for (const theme of ["light", "dark"] as const)
  test.describe(theme, () => {
    test.use({ colorScheme: theme });

    async function check(at: Locator, property: string, pair: Pair) {
      expect
        .soft(await difference(at, property, pair[theme]), `${at}`)
        .toBeLessThanOrEqual(ROUNDING);
    }

    test("page, card, primary button, active link, ring", async ({ page }) => {
      await signIn(page);
      await open(page, "/en/accounts");
      const button = page.getByRole("button", { name: "Add user" });
      await check(page.locator("body"), "background-color", PAGE);
      await check(page.locator("main .bg-card"), "background-color", CARD);
      await check(button, "background-color", PRIMARY);
      await check(
        page.locator("nav [aria-current=page]"),
        "background-color",
        NAV_ACTIVE,
      );
      await page.keyboard.press("Tab");
      await check(page.locator(":focus"), "outline-color", RING);
    });

    test("a badge of each variant", async ({ page }) => {
      await signIn(page);
      await open(page, "/en/kit");
      const badges = page.locator(
        theme === "dark" ? "section.dark" : "section:not(.dark)",
      );
      for (const [name, pair] of Object.entries(BADGES))
        await check(badges.locator(`span.h-5\\.5.${name}`), "color", pair);
    });
  });
