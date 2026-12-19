import { createTranslator } from "next-intl";
import { expect, test } from "vitest";
import en from "@/messages/en.json";
import vi from "@/messages/vi.json";
import { ApiError, NetworkError } from "./api";
import { editErrorKey, errorKey } from "./errors";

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
  new ApiError(400, "readme_too_large", "Too large"),
  new ApiError(400, "image_type", "Not an image"),
  new ApiError(400, "image_too_large", "Too large"),
  new ApiError(409, "image_quota", "Full"),
  new ApiError(403, "mfa_required", "Admins need multi-factor authentication"),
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
    "The README is too long. It can be up to 1 MB.",
    "Use a PNG, JPEG, GIF or WebP image.",
    "That image is too big. Images can be up to 2 MB.",
    "This repository's README images are full (20 MB). Remove some first.",
    "Admins need multi-factor authentication. Add a passkey first.",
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
    "README quá dài. Tối đa 1 MB.",
    "Hãy dùng ảnh PNG, JPEG, GIF hoặc WebP.",
    "Ảnh quá lớn. Mỗi ảnh tối đa 2 MB.",
    "Ảnh README của kho này đã đầy (20 MB). Hãy xóa bớt trước.",
    "Quản trị viên phải dùng xác thực hai bước. Hãy thêm khóa truy cập trước.",
    "Đã có lỗi. Hãy thử lại.",
    "Đã có lỗi. Hãy thử lại.",
    "Đã có lỗi. Hãy thử lại.",
  ]);
});

test("a refused edit says you have no permission, not that you can only delete", () => {
  expect(editErrorKey(new ApiError(403, "not_owner", "Not yours"))).toBe(
    "notAllowed",
  );
  expect(editErrorKey(new ApiError(409, "image_quota", "Full"))).toBe(
    "imageQuota",
  );
});
