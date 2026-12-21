import { TriangleAlert } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { Alert } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { CommandBox } from "@/components/ui/command-box";
import { Dialog } from "@/components/ui/dialog";
import type { SystemSecret } from "@/types/api";

type SecretDialogProps = {
  result: SystemSecret;
  host: string;
  onDone: () => void;
};

const keepOpen = () => undefined;

export function SecretDialog({
  result: { username, secret },
  host,
  onDone,
}: SecretDialogProps) {
  const t = useTranslations();
  const [copied, setCopied] = useState(false);

  return (
    <Dialog
      open
      onOpenChange={keepOpen}
      width={520}
      title={t("system.secret.title", { name: username })}
      className="gap-3.5"
      footer={
        <Button variant="primary" disabled={!copied} onClick={onDone}>
          {t("common.done")}
        </Button>
      }
    >
      <Alert tone="strong" icon={TriangleAlert}>
        {t("system.secret.once")}
      </Alert>
      <CommandBox value={secret} copyLabel={t("system.secret.copy")} />
      <div className="flex flex-col gap-1.5">
        <span className="font-medium text-[13px]">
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
        {t("system.secret.copied")}
      </label>
    </Dialog>
  );
}
