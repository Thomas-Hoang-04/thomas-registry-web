"use client";

import { TriangleAlert } from "lucide-react";
import { useTranslations } from "next-intl";
import { Alert } from "@/components/ui/alert";
import { useMe } from "@/features/auth/queries";
import { AppCard } from "./app-card";
import { CodesCard } from "./codes-card";
import { DefaultMethodCard } from "./default-method-card";
import { PasskeysCard } from "./passkeys-card";
import { useMfa } from "./queries";
import { TwoStepCard } from "./two-step-card";

export function SignInPage() {
  const t = useTranslations();
  const { data: me } = useMe();
  const { data: mfa } = useMfa();
  if (!me || !mfa) return null;

  return (
    <>
      {me.mfaSetupRequired && (
        <Alert tone="strong" icon={TriangleAlert}>
          {t("auth.mfa.required")}
        </Alert>
      )}
      <div className="flex w-full max-w-180 flex-col gap-5">
        <TwoStepCard mfa={mfa} />
        <PasskeysCard />
        <AppCard mfa={mfa} />
        <DefaultMethodCard mfa={mfa} />
        <CodesCard mfa={mfa} />
      </div>
    </>
  );
}
