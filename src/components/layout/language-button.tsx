"use client";

import { useLocale, useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { usePathname, useRouter } from "@/i18n/navigation";

const OTHER = { en: "vi", vi: "en" } as const;

export function LanguageButton({ className }: { className?: string }) {
  const t = useTranslations();
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();

  return (
    <Button
      variant="ghost"
      size="sm"
      aria-label={t("language")}
      className={className}
      onClick={() => router.replace(pathname, { locale: OTHER[locale] })}
    >
      {locale.toUpperCase()}
    </Button>
  );
}
