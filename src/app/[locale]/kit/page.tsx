import { notFound } from "next/navigation";
import { useNow, useTranslations } from "next-intl";
import { useFormat } from "@/hooks/use-format";
import { ApiError, NetworkError } from "@/lib/api";
import { errorKey } from "@/lib/errors";
import { shortDigest } from "@/lib/format";
import { Samples } from "./samples";

const HOUR = 3_600_000;
const DIGEST =
  "sha256:3f2a9c1e5b7d4f608192a3b4c5d6e7f8091a2b3c4d5e6f708192a3b4c5d69c1e";

const ERRORS = [
  new NetworkError(),
  new ApiError(503, "registry_unavailable", ""),
  new ApiError(429, "rate_limited", ""),
  new ApiError(403, "not_owner", ""),
  new ApiError(500, "internal", ""),
];

const TOKENS = [
  "background",
  "foreground",
  "primary",
  "primary-hover",
  "primary-foreground",
  "primary-text",
  "primary-text-hover",
  "primary-soft",
  "primary-line",
  "ring",
  "muted",
  "muted-foreground",
  "border",
  "surface",
  "card",
  "card-line",
  "panel",
  "panel-line",
  "sidebar",
  "sidebar-foreground",
  "sidebar-border",
  "sidebar-hover",
  "sidebar-accent",
  "sidebar-accent-line",
  "sheet",
  "topbar",
  "topbar-line",
  "dialog",
  "dialog-footer",
  "scrim",
  "success",
  "success-soft",
  "success-line",
  "warning",
  "warning-soft",
  "warning-line",
  "warning-strong",
  "destructive",
  "destructive-foreground",
  "destructive-text",
  "destructive-soft",
  "destructive-line",
  "info",
  "info-soft",
  "info-line",
  "action",
  "action-soft",
  "action-line",
  "chart-accent",
  "code-bg",
  "row",
  "row-line",
  "tooltip",
  "tooltip-foreground",
];

export default function Kit() {
  const t = useTranslations();
  const format = useFormat();
  const now = useNow().getTime();
  if (process.env.NODE_ENV === "production") notFound();
  return (
    <main className="mx-auto flex max-w-310 flex-col gap-6 p-6">
      <h1 className="font-bold text-2xl tracking-[-0.01em]">Kit · tokens</h1>
      <p>Tổng quan · Kho lưu trữ · Hoạt động · Người dùng</p>
      <p className="font-bold font-numbers text-[28px] tabular-nums tracking-[-0.02em]">
        48.3 GB
      </p>
      <p className="font-code text-[13px]">sha256:3f2a…9c1e · đẩy lên</p>
      <p>
        {t("nav.overview")} · {t("nav.repositories")} · {t("nav.activity")} ·{" "}
        {t("nav.users")} · {t("nav.settings")}
      </p>
      <p>
        {t("repo.deleteImage.confirm", { count: 1 })} ·{" "}
        {t("repo.deleteImage.confirm", { count: 3 })}
      </p>
      <p>{t("users.password.once", { username: "minh" })}</p>
      <p>
        {format.relative(new Date(now))} ·{" "}
        {format.relative(new Date(now - 3 * HOUR))} ·{" "}
        {format.dateTime(new Date("2026-10-25T15:12:00+07:00"))} ·{" "}
        {format.schedule(new Date("2026-10-04T03:00:00+07:00"))} ·{" "}
        {format.took(48_000)} · {format.took(600_000)}
      </p>
      <p className="font-numbers tabular-nums">
        {format.size(3_408_729)} · {format.size(48_300_000_000)}
      </p>
      <p className="font-code text-[13px]">{shortDigest(DIGEST)}</p>
      <ul>
        {ERRORS.map((error) => (
          <li key={errorKey(error)}>{t(`error.${errorKey(error)}`)}</li>
        ))}
      </ul>
      <div className="grid gap-6 md:grid-cols-2">
        <section className="rounded-xl bg-background p-6 text-foreground">
          <Samples />
        </section>
        <section className="dark rounded-xl bg-background p-6 text-foreground">
          <Samples />
        </section>
      </div>
      <ul className="grid grid-cols-[repeat(auto-fill,minmax(220px,1fr))] gap-3">
        {TOKENS.map((token) => (
          <li key={token} className="flex items-center gap-3 text-[13px]">
            <span
              className="size-8 shrink-0 rounded-md border"
              style={{ background: `var(--${token})` }}
            />
            <span className="font-code">--{token}</span>
          </li>
        ))}
      </ul>
    </main>
  );
}
