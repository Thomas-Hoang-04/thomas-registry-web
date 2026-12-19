import { Smartphone } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useFormat } from "@/hooks/use-format";
import type { Mfa } from "@/types/api";
import { ActionDialog } from "./action-dialog";
import { removeTotp } from "./api";
import { useRefreshTwoStep } from "./queries";
import { useTurnOn } from "./use-turn-on";

export function AppCard({ mfa }: { mfa: Mfa }) {
  const t = useTranslations();
  const format = useFormat();
  const refresh = useRefreshTwoStep();
  const { withApp, isPending, dialogs } = useTurnOn();
  const [removing, setRemoving] = useState(false);

  return (
    <Card className="flex flex-wrap items-center gap-3.5">
      <span
        aria-hidden
        className="inline-flex size-9 items-center justify-center rounded-lg bg-muted text-muted-foreground"
      >
        <Smartphone className="size-4" />
      </span>
      <div className="min-w-50 flex-1">
        <h2 className="font-semibold text-[15px]">{t("mfa.app.title")}</h2>
        <p className="m-0 mt-0.5 text-[13px] text-muted-foreground">
          {mfa.totpSince
            ? t("mfa.app.since", {
                date: format.added(new Date(mfa.totpSince)),
              })
            : t("mfa.app.notSet")}
        </p>
      </div>
      {mfa.totpSince ? (
        <Button size="sm" onClick={() => setRemoving(true)}>
          {t("mfa.app.remove.label")}
        </Button>
      ) : (
        <Button
          variant="primary"
          size="sm"
          disabled={isPending}
          onClick={withApp}
        >
          {t("mfa.app.setUp")}
        </Button>
      )}
      {dialogs}
      {removing && (
        <ActionDialog
          title={t("mfa.app.remove.title")}
          body={t("mfa.app.remove.body")}
          action={t("mfa.app.remove.label")}
          danger
          run={removeTotp}
          onDone={() => {
            setRemoving(false);
            void refresh();
          }}
          onClose={() => setRemoving(false)}
        />
      )}
    </Card>
  );
}
