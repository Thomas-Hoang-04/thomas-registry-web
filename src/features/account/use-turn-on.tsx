import { useTranslations } from "next-intl";
import { useState } from "react";
import { toast } from "sonner";
import type { TotpSetup } from "@/types/api";
import { newRecoveryCodes, setUpTotp } from "./api";
import { CodesDialog } from "./codes-dialog";
import { useRefreshTwoStep } from "./queries";
import { TotpDialog } from "./totp-dialog";
import { usePasswordFirst } from "./use-password-first";

export function useTurnOn() {
  const t = useTranslations();
  const refresh = useRefreshTwoStep();
  const [setup, setSetup] = useState<TotpSetup | null>(null);
  const [codes, setCodes] = useState<string[] | null>(null);
  const app = usePasswordFirst(setUpTotp, setSetup, t("mfa.confirmBody"));
  const passkey = usePasswordFirst(
    newRecoveryCodes,
    ({ recoveryCodes }) => turnedOn(recoveryCodes),
    t("mfa.confirmBody"),
  );

  function turnedOn(recoveryCodes: string[] | null) {
    setSetup(null);
    setCodes(recoveryCodes);
    void refresh();
  }

  function saved() {
    setCodes(null);
    toast.success(t("mfa.on"));
  }

  return {
    withApp: () => app.mutation.mutate(),
    withPasskey: () => passkey.mutation.mutate(),
    isPending: app.mutation.isPending || passkey.mutation.isPending,
    dialogs: (
      <>
        {app.confirm}
        {passkey.confirm}
        {setup && (
          <TotpDialog
            setup={setup}
            onClose={() => setSetup(null)}
            onEnabled={turnedOn}
          />
        )}
        {codes && <CodesDialog codes={codes} onDone={saved} />}
      </>
    ),
  };
}
