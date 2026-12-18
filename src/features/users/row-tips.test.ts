import { expect, test } from "vitest";
import type { Account } from "@/types/api";
import { removeTip, resetTip } from "./row-tips";

const ROW: Account = {
  username: "x",
  role: "member",
  twoStep: "off",
  description: null,
  scopes: null,
  lastUsedAt: null,
  createdBy: null,
  passkeyCount: 0,
  imageCount: 0,
  lastSignInAt: null,
  canReset: true,
  canRemove: true,
};

test.each([
  [
    "your own row",
    { role: "admin", canReset: false, canRemove: false },
    "self",
    "admin",
  ],
  [
    "another admin",
    { role: "admin", canReset: true, canRemove: false },
    "reset",
    "admin",
  ],
  [
    "a member",
    { role: "member", canReset: true, canRemove: true },
    "reset",
    undefined,
  ],
  [
    "hub-bot",
    { role: "system", canReset: false, canRemove: false },
    "system",
    "system",
  ],
] as const)("%s gets the Users screen's tooltips", (_, rights, reset, remove) => {
  const account = { ...ROW, ...rights };
  expect([resetTip(account), removeTip(account)]).toEqual([reset, remove]);
});
