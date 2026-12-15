import { expect, test } from "vitest";
import { isSecret, masked } from "./env";

test("a variable whose name looks secret is hidden, whatever its value", () => {
  expect(isSecret("DB_PASSWORD=n0tiguide-db-2026")).toBe(true);
  expect(isSecret("smtp_token=sg_live_4f9c2e71")).toBe(true);
  expect(isSecret("APP_ENV=production")).toBe(false);
  expect(isSecret("GREETING=my secret")).toBe(false);
});

test("a hidden value keeps its name", () => {
  expect(masked("DB_PASSWORD=n0tiguide-db-2026")).toBe("DB_PASSWORD=••••••••");
});
