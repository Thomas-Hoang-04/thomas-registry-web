import { ApiError } from "./api";

export function isNotFound(error: unknown) {
  return error instanceof ApiError && error.code === "not_found";
}
