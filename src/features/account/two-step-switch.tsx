import { useTranslations } from "next-intl";
import { useState } from "react";
import { code } from "@/components/ui/code";
import { Switch } from "@/components/ui/switch";
import type { Mfa } from "@/types/api";
import { ActionDialog } from "./action-dialog";
import { turnOffTwoStep } from "./api";
import { useRefreshTwoStep } from "./queries";
import { useTurnOn } from "./use-turn-on";

export function TwoStepSwitch({ mfa }: { mfa: Mfa }) {
  const t = useTranslations();
  const refresh = useRefreshTwoStep();
  const { withApp, withPasskey, isPending, dialogs } = useTurnOn();
  const [turningOff, setTurningOff] = useState(false);
  const turnOn = mfa.passkeyCount > 0 ? withPasskey : withApp;

  return (
    <>
      <Switch
        label={t("mfa.switch")}
        checked={mfa.enabled}
        onCheckedChange={(on) => (on ? turnOn() : setTurningOff(true))}
        disabled={isPending}
      />
      {dialogs}
      {turningOff && (
        <ActionDialog
          title={t("mfa.turnOff.title")}
          body={t.rich("mfa.turnOff.body", { code })}
          action={t("mfa.turnOff.label")}
          danger
          run={turnOffTwoStep}
          onDone={() => {
            setTurningOff(false);
            void refresh();
          }}
          onClose={() => setTurningOff(false)}
        />
      )}
    </>
  );
}
