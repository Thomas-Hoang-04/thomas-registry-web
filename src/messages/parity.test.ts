import { expect, test } from "vitest";
import en from "./en.json";
import vi from "./vi.json";

type Messages = { [key: string]: string | Messages };

function keys(messages: Messages, prefix = ""): string[] {
  return Object.entries(messages).flatMap(([key, value]) =>
    typeof value === "string"
      ? [`${prefix}${key}`]
      : keys(value, `${prefix}${key}.`),
  );
}

test("en and vi hold the same keys", () => {
  expect(keys(vi).sort()).toEqual(keys(en).sort());
});
