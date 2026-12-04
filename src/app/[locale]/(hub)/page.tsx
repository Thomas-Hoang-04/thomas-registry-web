import { useTranslations } from "next-intl";

export default function Overview() {
  const t = useTranslations("overview");
  return (
    <h1 className="font-bold text-2xl tracking-[-0.01em]">{t("title")}</h1>
  );
}
