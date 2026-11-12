import { useLocale, useNow, useTranslations } from "next-intl";
import { createFormat } from "@/lib/format";

export function useFormat() {
  return createFormat(useLocale(), useTranslations("time"), useNow());
}
