import { ApiError, NetworkError } from "./api";

export function passkeyFailed(error: Error) {
  if (error instanceof ApiError) return error.code === "passkey_failed";
  return !(error instanceof NetworkError);
}
