import { TriangleAlert } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { Alert } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { CommandBox } from "@/components/ui/command-box";
import { Dialog } from "@/components/ui/dialog";
import type { AccountPassword } from "@/types/api";

type PasswordDialogProps = {
  result: AccountPassword;
  host: string;
  onDone: () => void;
};

const keepOpen = () => undefined;

export function PasswordDialog({
  result: { username, password },
  host,
  onDone,
}: PasswordDialogProps) {
  const t = useTranslations();
  const [copied, setCopied] = useState(false);

  return (
    <Dialog
      open
      onOpenChange={keepOpen}
      width={480}
      title={t("users.password.title", { username })}
      className="gap-3.5"
      footer={
        <Button variant="primary" disabled={!copied} onClick={onDone}>
          {t("common.done")}
        </Button>
      }
    >
      <Alert tone="warning" icon={TriangleAlert}>
        {t("users.password.once", { username })}
      </Alert>
      <div className="flex flex-col gap-1.5">
        <span className="font-medium text-sm">{t("auth.password")}</span>
        <CommandBox value={password} copyLabel={t("users.password.copy")} />
      </div>
      <div className="flex flex-col gap-1.5">
        <span className="font-medium text-sm">
          {t("users.password.docker")}
        </span>
        <CommandBox
          value={`docker login ${host} -u ${username}`}
          copyLabel={t("common.copyDockerLogin")}
        />
      </div>
      <label className="flex cursor-pointer items-center gap-2.5 font-medium text-sm">
        <input
          type="checkbox"
          checked={copied}
          onChange={(event) => setCopied(event.target.checked)}
          className="m-0 size-4 accent-primary"
        />
        {t("users.password.copied")}
      </label>
    </Dialog>
  );
}
