import { ApiError } from "@/lib/api";
import { passkeyFailed } from "@/lib/passkey";

export function loginAlert(error: Error) {
  if (passkeyFailed(error)) return "passkeyFailed";
  if (!(error instanceof ApiError)) return undefined;
  if (error.status === 401) return "wrong";
  if (error.status === 429) return "tooMany";
  if (error.code === "system_account") return "systemAccount";
  if (error.status === 403 && error.code === "") return "blocked";
  return undefined;
}
