import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import {
  AlertDialog,
  DialogCancel,
  DialogDescription,
} from "@/components/ui/dialog";
import { removeRule } from "./api";
import { useChangeRule } from "./use-change-rule";

type UseGeneralDialogProps = {
  repo: string;
  onClose: () => void;
};

export function UseGeneralDialog({ repo, onClose }: UseGeneralDialogProps) {
  const t = useTranslations("cleanup.custom.reset");
  const remove = useChangeRule("saved", onClose);

  return (
    <AlertDialog
      open
      onOpenChange={(open) => !open && onClose()}
      width={420}
      title={t("title", { repo })}
      footer={
        <>
          <DialogCancel />
          <Button
            variant="danger"
            disabled={remove.isPending}
            onClick={() => remove.mutate(() => removeRule(repo))}
          >
            {t("label")}
          </Button>
        </>
      }
    >
      <DialogDescription>{t("body")}</DialogDescription>
    </AlertDialog>
  );
}
