import { RefreshCw } from "lucide-react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";

type CheckAgainProps = {
  target: string;
  checking: boolean;
  onCheck: () => void;
};

export function CheckAgain({ target, checking, onCheck }: CheckAgainProps) {
  const t = useTranslations("repo");

  return (
    <Button
      variant="ghost"
      size="icon"
      className="size-7"
      aria-label={t("checkAgain", { tag: target })}
      aria-busy={checking}
      onClick={onCheck}
    >
      {checking ? <Spinner className="text-primary-text" /> : <RefreshCw />}
    </Button>
  );
}
