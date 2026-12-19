import { useMutation } from "@tanstack/react-query";
import { useTranslations } from "next-intl";
import { toast } from "sonner";
import { Card } from "@/components/ui/card";
import { SegmentedControl } from "@/components/ui/segmented-control";
import { errorKey } from "@/lib/errors";
import type { Mfa } from "@/types/api";
import { setDefaultMethod } from "./api";
import { useRefreshTwoStep } from "./queries";

export function DefaultMethodCard({ mfa }: { mfa: Mfa }) {
  const t = useTranslations();
  const refresh = useRefreshTwoStep();
  const change = useMutation({
    mutationFn: setDefaultMethod,
    onSuccess: () => {
      toast.success(t("mfa.default.changed"));
      return refresh();
    },
    onError: (error) => toast.error(t(`error.${errorKey(error)}`)),
  });
  if (!mfa.defaultMethod || !mfa.totpSince || !mfa.passkeyCount) return null;

  return (
    <Card className="flex flex-wrap items-center gap-3.5">
      <div className="min-w-50 flex-1">
        <h2 className="font-semibold text-[15px]">{t("mfa.default.title")}</h2>
        <p className="m-0 mt-0.5 text-[13px] text-muted-foreground">
          {t("mfa.default.intro")}
        </p>
      </div>
      <SegmentedControl
        variant="sm"
        label={t("mfa.default.title")}
        value={change.isPending ? change.variables : mfa.defaultMethod}
        onValueChange={(method) => change.mutate(method)}
        items={[
          { value: "totp", label: t("mfa.app.title") },
          { value: "passkey", label: t("mfa.default.passkey") },
        ]}
      />
    </Card>
  );
}
