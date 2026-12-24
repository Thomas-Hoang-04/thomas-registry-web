import { useTranslations } from "next-intl";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { AlertDialog, DialogDescription } from "@/components/ui/dialog";
import type { RuleFields } from "@/types/api";
import { saveRule } from "./api";
import { GENERAL_SCOPE, usePreview } from "./queries";
import { useChangeRule } from "./use-change-rule";

type TurnOnDialogProps = {
  fields: RuleFields;
  onClose: () => void;
  onDone: () => void;
};

export function TurnOnDialog({ fields, onClose, onDone }: TurnOnDialogProps) {
  const t = useTranslations();
  const { data, isError } = usePreview(GENERAL_SCOPE, fields);
  const turnOn = useChangeRule("isOn", onDone);
  const rows = data?.filter(({ rule }) => rule === "general");

  return (
    <AlertDialog
      open
      onOpenChange={(open) => !open && onClose()}
      width={460}
      title={t("cleanup.turnOn.title")}
      className="gap-3"
      footer={
        <>
          <Button onClick={onClose}>{t("cleanup.turnOn.later")}</Button>
          <Button
            variant="primary"
            disabled={!rows || turnOn.isPending}
            onClick={() =>
              turnOn.mutate(() => saveRule(GENERAL_SCOPE, "live", fields))
            }
          >
            {t("cleanup.turnOn.confirm")}
          </Button>
        </>
      }
    >
      {isError && <DialogDescription>{t("error.generic")}</DialogDescription>}
      {rows && (
        <>
          <DialogDescription className="text-foreground">
            {t("cleanup.turnOn.body", { count: rows.length })}
          </DialogDescription>
          <div className="flex flex-wrap gap-1.5">
            {rows.map(({ repo, tag }) => (
              <Badge
                key={`${repo}:${tag}`}
                variant="muted"
                className="font-code"
              >
                {`${repo}:${tag}`}
              </Badge>
            ))}
          </div>
        </>
      )}
    </AlertDialog>
  );
}
