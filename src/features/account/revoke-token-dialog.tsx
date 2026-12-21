import { useMutation } from "@tanstack/react-query";
import { useTranslations } from "next-intl";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { AlertDialog, DialogCancel } from "@/components/ui/dialog";
import { errorKey } from "@/lib/errors";
import type { AccessToken } from "@/types/api";
import { revokeToken } from "./api";
import { useRefreshTokens } from "./queries";

type RevokeTokenDialogProps = {
  token: AccessToken;
  onClose: () => void;
};

export function RevokeTokenDialog({ token, onClose }: RevokeTokenDialogProps) {
  const t = useTranslations();
  const refresh = useRefreshTokens();
  const revoke = useMutation({
    mutationFn: () => revokeToken(token.id),
    onSuccess: () => toast.success(t("tokens.revoked")),
    onError: (error) => toast.error(t(`error.${errorKey(error)}`)),
    onSettled: () => {
      void refresh();
      onClose();
    },
  });

  return (
    <AlertDialog
      open
      onOpenChange={(open) => !open && onClose()}
      width={420}
      title={t("tokens.revoke.title", { name: token.name })}
      footer={
        <>
          <DialogCancel />
          <Button
            variant="danger"
            disabled={revoke.isPending}
            onClick={() => revoke.mutate()}
          >
            {t("tokens.revoke.confirm")}
          </Button>
        </>
      }
    >
      <p className="m-0 text-muted-foreground text-sm">
        {t("tokens.revoke.body")}
      </p>
    </AlertDialog>
  );
}
