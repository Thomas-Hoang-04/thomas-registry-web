import { expect, test } from "vitest";
import { ApiError, NetworkError } from "@/lib/api";
import { twoStepAlert, wrongCode } from "./two-step-alert";

const MFA_FAILED = new ApiError(401, "mfa_failed", "");

test("a wrong code or passkey picks its alert until the fifth", () => {
  expect(wrongCode(MFA_FAILED)).toBe(true);
  expect(twoStepAlert(MFA_FAILED, "totp", 1)).toBe("mfaWrong");
  expect(twoStepAlert(MFA_FAILED, "recovery", 4)).toBe("mfaWrong");
  expect(twoStepAlert(MFA_FAILED, "passkey", 4)).toBe("passkeyFailed");
});

test("the fifth wrong code, or a pending sign-in that ended, goes back to the password", () => {
  expect(twoStepAlert(MFA_FAILED, "totp", 5)).toBe("expired");
  const ended = new ApiError(401, "not_signed_in", "");
  expect(wrongCode(ended)).toBe(false);
  expect(twoStepAlert(ended, "totp", 0)).toBe("expired");
});

test("other errors keep the sign-in alerts, and a refused prompt counts as no wrong code", () => {
  expect(twoStepAlert(new ApiError(429, "rate_limited", ""), "totp", 0)).toBe(
    "tooMany",
  );
  const refused = new Error("NotAllowedError");
  expect(wrongCode(refused)).toBe(false);
  expect(twoStepAlert(refused, "passkey", 0)).toBe("passkeyFailed");
  expect(twoStepAlert(new NetworkError(), "totp", 0)).toBe(undefined);
});
