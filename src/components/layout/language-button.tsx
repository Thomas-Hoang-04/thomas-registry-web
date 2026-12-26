"use client";

import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { usePathname, useRouter } from "@/i18n/navigation";

const OTHER = { en: "vi", vi: "en" } as const;
const FLAG_WIDTH = 18;
const FLAG_HEIGHT = 12;

export function LanguageButton({ className }: { className?: string }) {
  const t = useTranslations();
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();

  return (
    <Button
      variant="ghost"
      size="sm"
      data-leaves
      className={className}
      onClick={() => router.replace(pathname, { locale: OTHER[locale] })}
    >
      <Image
        src={`/flags/${locale}.svg`}
        alt=""
        width={FLAG_WIDTH}
        height={FLAG_HEIGHT}
      />
      <span className="sr-only">{t("language")}</span>
      {locale.toUpperCase()}
    </Button>
  );
}
