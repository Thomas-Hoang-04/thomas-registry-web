import { createTranslator } from "next-intl";
import { expect, test } from "vitest";
import en from "@/messages/en.json";
import vi from "@/messages/vi.json";
import { ApiError, NetworkError } from "./api";
import { errorKey } from "./errors";

const ERRORS = [
  new NetworkError(),
  new ApiError(403, "not_admin", "Admins only"),
  new ApiError(403, "protected_account", "This account is protected"),
  new ApiError(403, "not_owner", "Not yours"),
  new ApiError(409, "tags_changed", "The tags changed"),
  new ApiError(503, "registry_unavailable", "The registry is unavailable"),
  new ApiError(429, "rate_limited", "Too many requests"),
  new ApiError(429, "rate_limited", ""),
  new ApiError(401, "not_signed_in", "Sign in first"),
  new ApiError(403, "", ""),
  new ApiError(500, "internal", "Something went wrong"),
  new TypeError("not from the API"),
];

function strings(locale: "en" | "vi", messages: typeof en) {
  const t = createTranslator({ locale, messages, namespace: "error" });
  return ERRORS.map((error) => t(errorKey(error)));
}

test("English, by code and never by the API's message", () => {
  expect(strings("en", en)).toEqual([
    "Can't connect. Check your internet and try again.",
    "You don't have permission to do this",
    "You don't have permission to do this",
    "You can only delete images you pushed",
    "The list just changed. Check it again.",
    "The registry is busy. Try again in a moment.",
    "Too many requests. Wait a minute.",
    "Too many requests. Wait a minute.",
    "You've been signed out. Sign in again.",
    "Something went wrong. Try again.",
    "Something went wrong. Try again.",
    "Something went wrong. Try again.",
  ]);
});

test("Vietnamese, with the same keys", () => {
  expect(strings("vi", vi)).toEqual([
    "Không kết nối được. Hãy kiểm tra mạng rồi thử lại.",
    "Bạn không có quyền làm việc này",
    "Bạn không có quyền làm việc này",
    "Bạn chỉ xóa được image do mình đẩy lên",
    "Danh sách vừa thay đổi. Hãy kiểm tra lại.",
    "Hệ thống đang bận. Hãy thử lại sau ít phút.",
    "Quá nhiều yêu cầu. Hãy đợi một phút.",
    "Quá nhiều yêu cầu. Hãy đợi một phút.",
    "Bạn đã bị đăng xuất. Hãy đăng nhập lại.",
    "Đã có lỗi. Hãy thử lại.",
    "Đã có lỗi. Hãy thử lại.",
    "Đã có lỗi. Hãy thử lại.",
  ]);
});
