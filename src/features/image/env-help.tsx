import { CircleHelp } from "lucide-react";
import { useTranslations } from "next-intl";
import { Tooltip } from "@/components/ui/tooltip";

export function EnvHelp() {
  const t = useTranslations("image.envValue");

  return (
    <Tooltip content={t("tip")}>
      <button
        type="button"
        aria-label={t("about")}
        className="inline-flex cursor-help text-muted-foreground"
      >
        <CircleHelp className="size-3.5" />
      </button>
    </Tooltip>
  );
}
