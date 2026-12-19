import { TriangleAlert } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { Alert } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import type { Mfa } from "@/types/api";
import { ActionDialog } from "./action-dialog";
import { newRecoveryCodes } from "./api";
import { CodesDialog } from "./codes-dialog";
import { useRefreshTwoStep } from "./queries";

const LOW_CODES = 3;

export function CodesCard({ mfa }: { mfa: Mfa }) {
  const t = useTranslations();
  const refresh = useRefreshTwoStep();
  const [asking, setAsking] = useState(false);
  const [codes, setCodes] = useState<string[] | null>(null);
  const left = mfa.recoveryCodesLeft;
  const none = !mfa.enabled && left === 0;
  const low = mfa.enabled && left <= LOW_CODES;

  return (
    <Card className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center gap-3.5">
        <div className="min-w-50 flex-1">
          <h2 className="font-semibold text-[15px]">{t("mfa.codes.title")}</h2>
          <p className="m-0 mt-0.5 text-[13px] text-muted-foreground">
            {t("mfa.codes.intro")}
          </p>
        </div>
        <Badge variant={low ? "warning" : "outline"}>
          {none ? t("mfa.codes.none") : t("mfa.codes.left", { count: left })}
        </Badge>
        <Button size="sm" onClick={() => setAsking(true)}>
          {t("mfa.codes.generate")}
        </Button>
      </div>
      {low && (
        <Alert tone="strong" icon={TriangleAlert}>
          {t("mfa.codes.low", { count: left })}
        </Alert>
      )}
      {asking && (
        <ActionDialog
          title={t("mfa.codes.confirmTitle")}
          body={t("mfa.codes.confirmBody")}
          action={t("mfa.codes.confirm")}
          run={newRecoveryCodes}
          onDone={({ recoveryCodes }) => {
            setAsking(false);
            setCodes(recoveryCodes);
            void refresh();
          }}
          onClose={() => setAsking(false)}
        />
      )}
      {codes && <CodesDialog codes={codes} onDone={() => setCodes(null)} />}
    </Card>
  );
}
