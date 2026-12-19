import { useTranslations } from "next-intl";

export function OrDivider() {
  const t = useTranslations();

  return (
    <div className="flex items-center gap-3 text-muted-foreground text-xs">
      <span aria-hidden className="h-px flex-1 bg-border" />
      {t("auth.or")}
      <span aria-hidden className="h-px flex-1 bg-border" />
    </div>
  );
}
