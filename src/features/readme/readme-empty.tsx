import { FileText } from "lucide-react";
import { useTranslations } from "next-intl";

export function ReadmeEmpty() {
  const t = useTranslations("readme.empty");

  return (
    <div className="flex flex-col items-center gap-3 px-4 py-10 text-center">
      <span className="inline-flex size-12 items-center justify-center rounded-xl bg-muted text-muted-foreground">
        <FileText className="size-5.5" />
      </span>
      <h2 className="font-semibold text-lg">{t("title")}</h2>
      <p className="max-w-105 text-muted-foreground">{t("body")}</p>
    </div>
  );
}
