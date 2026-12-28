import { useTranslations } from "next-intl";
import type { ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { AlertDialog, DialogCancel } from "@/components/ui/dialog";
import { usePasswordFirst } from "./use-password-first";

type ActionDialogProps<T> = {
  title: string;
  body: ReactNode;
  action: string;
  danger?: boolean;
  run: () => Promise<T>;
  onDone: (result: T) => void;
  onClose: () => void;
};

export function ActionDialog<T>({
  title,
  body,
  action,
  danger,
  run,
  onDone,
  onClose,
}: ActionDialogProps<T>) {
  const t = useTranslations();
  const { mutation, confirm } = usePasswordFirst(
    run,
    onDone,
    t("mfa.confirmBody"),
  );

  return (
    <AlertDialog
      open
      onOpenChange={(open) => !open && onClose()}
      width={420}
      title={title}
      footer={
        <>
          <DialogCancel />
          <Button
            variant={danger ? "danger" : "primary"}
            disabled={mutation.isPending}
            onClick={() => mutation.mutate()}
          >
            {action}
          </Button>
        </>
      }
    >
      <p className="m-0 text-muted-foreground text-sm">{body}</p>
      {confirm}
    </AlertDialog>
  );
}
