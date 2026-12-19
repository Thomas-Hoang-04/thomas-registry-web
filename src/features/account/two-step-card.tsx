import { ShieldAlert, ShieldCheck } from "lucide-react";
import { useTranslations } from "next-intl";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import type { Mfa } from "@/types/api";
import { TwoStepSwitch } from "./two-step-switch";

export function TwoStepCard({ mfa }: { mfa: Mfa }) {
  const t = useTranslations();
  const Icon = mfa.enabled ? ShieldCheck : ShieldAlert;

  return (
    <Card className="flex items-start gap-3.5">
      <Icon
        aria-hidden
        className={cn(
          "mt-0.5 size-5 shrink-0",
          mfa.enabled ? "text-success" : "text-warning",
        )}
      />
      <div className="min-w-0 flex-1">
        <h2 className="font-semibold text-[15px]">
          {t(mfa.enabled ? "mfa.on" : "mfa.off")}
        </h2>
        <p className="m-0 mt-1 text-muted-foreground">{t("mfa.intro")}</p>
      </div>
      {mfa.required ? (
        <span className="whitespace-nowrap text-muted-foreground text-xs">
          {t("mfa.requiredForAdmins")}
        </span>
      ) : (
        <TwoStepSwitch mfa={mfa} />
      )}
    </Card>
  );
}
