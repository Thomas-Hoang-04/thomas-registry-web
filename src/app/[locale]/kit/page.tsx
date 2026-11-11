import { notFound } from "next/navigation";
import { useTranslations } from "next-intl";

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
