import { TriangleAlert } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { Alert } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { CommandBox } from "@/components/ui/command-box";
import { Dialog } from "@/components/ui/dialog";
import type { CreatedToken, Me } from "@/types/api";

const keepOpen = () => undefined;

type TokenDialogProps = {
  created: CreatedToken;
  me: Me;
  onDone: () => void;
};

export function TokenDialog({ created, me, onDone }: TokenDialogProps) {
  const t = useTranslations();
  const [copied, setCopied] = useState(false);

  return (
    <Dialog
      open
      onOpenChange={keepOpen}
      width={520}
      title={t("tokens.ready", { name: created.name })}
      className="gap-3.5"
      footer={
        <Button variant="primary" disabled={!copied} onClick={onDone}>
          {t("common.done")}
        </Button>
      }
    >
      <Alert tone="strong" icon={TriangleAlert}>
        {t("tokens.once")}
      </Alert>
      <CommandBox value={created.token} copyLabel={t("tokens.copy")} />
      <div className="flex flex-col gap-1.5">
        <span className="font-medium text-[13px]">{t("account.docker")}</span>
        <CommandBox
          value={`docker login ${me.registryHost} -u ${me.username}`}
          copyLabel={t("common.copyDockerLogin")}
        />
        <p className="m-0 text-muted-foreground text-xs">{t("tokens.paste")}</p>
      </div>
      <label className="flex cursor-pointer items-center gap-2.5 font-medium text-sm">
        <input
          type="checkbox"
          checked={copied}
          onChange={(event) => setCopied(event.target.checked)}
          className="m-0 size-4 accent-primary"
        />
        {t("tokens.copied")}
      </label>
    </Dialog>
  );
}
