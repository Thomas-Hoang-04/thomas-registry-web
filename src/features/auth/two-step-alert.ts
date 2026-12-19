import { ApiError } from "@/lib/api";
import type { MfaMethod } from "@/types/api";
import { loginAlert } from "./login-alert";

const WRONG_CODE_LIMIT = 5;

export function wrongCode(error: Error) {
  return error instanceof ApiError && error.code === "mfa_failed";
}

export function twoStepAlert(error: Error, method: MfaMethod, wrong: number) {
  if (error instanceof ApiError && error.code === "not_signed_in")
    return "expired";
  if (!wrongCode(error)) return loginAlert(error);
  if (wrong >= WRONG_CODE_LIMIT) return "expired";
  return method === "passkey" ? "passkeyFailed" : "mfaWrong";
}
