import { expect, test } from "vitest";
import { ApiError, NetworkError } from "@/lib/api";
import { loginAlert } from "./login-alert";

test("sign-in errors pick their alert", () => {
  expect(loginAlert(new ApiError(401, "wrong_credentials", ""))).toBe("wrong");
  expect(loginAlert(new ApiError(429, "rate_limited", ""))).toBe("tooMany");
  expect(loginAlert(new ApiError(403, "", ""))).toBe("blocked");
});

test("any other error has no alert", () => {
  expect(loginAlert(new ApiError(403, "bad_origin", ""))).toBe(undefined);
  expect(loginAlert(new ApiError(502, "", ""))).toBe(undefined);
  expect(loginAlert(new NetworkError())).toBe(undefined);
});
