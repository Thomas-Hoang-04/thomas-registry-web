import { ApiError, NetworkError } from "./api";

const KEY_BY_CODE = {
  not_admin: "notAllowed",
  protected_account: "notAllowed",
  not_owner: "notYours",
  tags_changed: "changed",
  registry_unavailable: "busy",
  rate_limited: "tooMany",
  not_signed_in: "signedOut",
  readme_too_large: "readmeTooLarge",
  image_type: "imageType",
  image_too_large: "imageTooLarge",
  image_quota: "imageQuota",
  mfa_required: "mfaRequired",
} as const;

type Code = keyof typeof KEY_BY_CODE;

export function errorKey(error: unknown) {
  if (error instanceof NetworkError) return "network";
  if (error instanceof ApiError && error.code in KEY_BY_CODE)
    return KEY_BY_CODE[error.code as Code];
  return "generic";
}

export function editErrorKey(error: unknown) {
  const key = errorKey(error);
  return key === "notYours" ? "notAllowed" : key;
}
