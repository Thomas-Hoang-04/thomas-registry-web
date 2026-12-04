import { ApiError } from "@/lib/api";

export function loginAlert(error: Error) {
  if (!(error instanceof ApiError)) return undefined;
  if (error.status === 401) return "wrong";
  if (error.status === 429) return "tooMany";
  if (error.status === 403 && error.code === "") return "blocked";
  return undefined;
}
