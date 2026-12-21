import type { Account } from "@/types/api";

export function resetTip({ role, canReset }: Account) {
  if (canReset) return "reset";
  return role === "system" ? "system" : "self";
}

export function removeTip({ role, canRemove }: Account) {
  if (canRemove) return undefined;
  return role === "system" ? "system" : "admin";
}

export function mfaResetTip({ canReset, twoStep }: Account) {
  if (!canReset) return "selfTwoStep";
  return twoStep === "on" ? "resetMfa" : "twoStepOff";
}
