import { CircleAlert } from "lucide-react";
import { useTranslations } from "next-intl";
import { Alert } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";

export function LoadFailed({ onRetry }: { onRetry: () => void }) {
  const t = useTranslations();
  return (
    <Alert tone="danger" icon={CircleAlert}>
      <span className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2.5">
        {t("error.generic")}
        <Button size="sm" onClick={() => onRetry()}>
          {t("common.retry")}
        </Button>
      </span>
    </Alert>
  );
}
