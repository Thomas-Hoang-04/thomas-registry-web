const DAY_MS = 24 * 60 * 60_000;
const SOON_DAYS = 7;

export function expiry(expiresAt: string | null, now: Date) {
  if (!expiresAt) return "never";
  const left = Date.parse(expiresAt) - now.getTime();
  if (left <= 0) return "expired";
  return left <= SOON_DAYS * DAY_MS ? "soon" : "later";
}
