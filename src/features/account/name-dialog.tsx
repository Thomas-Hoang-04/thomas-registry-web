import { useMutation } from "@tanstack/react-query";
import { Check } from "lucide-react";
import { useTranslations } from "next-intl";
import { type SubmitEvent, useId, useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Dialog } from "@/components/ui/dialog";
import { errorKey } from "@/lib/errors";
import type { PasskeyAdded } from "@/types/api";
import { renamePasskey } from "./api";
import { Field } from "./field";
import { useRefreshPasskeys } from "./queries";

const NICKNAME_MAX = 64;

type NameDialogProps = {
  passkey: PasskeyAdded;
  renaming: boolean;
  onClose: () => void;
};

export function NameDialog({ passkey, renaming, onClose }: NameDialogProps) {
  const t = useTranslations();
  const id = useId();
  const refresh = useRefreshPasskeys();
  const [nickname, setNickname] = useState(passkey.nickname);
  const rename = useMutation({
    mutationFn: () => renamePasskey(passkey.id, nickname.trim()),
    onSuccess: () => {
      if (renaming) toast.success(t("passkeys.renamed"));
      onClose();
    },
    onError: (error) => toast.error(t(`error.${errorKey(error)}`)),
    onSettled: () => {
      void refresh();
    },
  });

  function submit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    rename.mutate();
  }

  return (
    <Dialog
      open
      onOpenChange={(open) => !open && onClose()}
      width={420}
      title={
        renaming ? (
          t("passkeys.rename.title")
        ) : (
          <span className="flex items-center gap-2.5">
            <span
              aria-hidden
              className="inline-flex size-9 items-center justify-center rounded-full bg-success-soft text-success"
            >
              <Check className="size-4" />
            </span>
            {t("passkeys.name.title")}
          </span>
        )
      }
      className="gap-3"
      footer={
        <Button
          type="submit"
          form={`${id}-form`}
          variant="primary"
          disabled={nickname.trim() === "" || rename.isPending}
        >
          {t("common.save")}
        </Button>
      }
    >
      <form id={`${id}-form`} onSubmit={submit}>
        <Field
          label={t("passkeys.name.label")}
          value={nickname}
          maxLength={NICKNAME_MAX}
          autoComplete="off"
          onChange={(event) => setNickname(event.target.value)}
        />
      </form>
    </Dialog>
  );
}
