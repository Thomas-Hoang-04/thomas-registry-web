import { useTranslations } from "next-intl";
import { Badge } from "@/components/ui/badge";

export function CountBadge({ count }: { count: number }) {
  const t = useTranslations("cleanup.preview");
  return (
    <Badge variant={count === 0 ? "success" : "warning"}>
      {t("count", { count })}
    </Badge>
  );
}
