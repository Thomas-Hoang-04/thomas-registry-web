import { useTranslations } from "next-intl";
import type { ReactNode } from "react";
import { LeaveGuard } from "@/components/layout/leave-guard";
import { Button } from "@/components/ui/button";

type RuleFooterProps = {
  dirty: boolean;
  ready: boolean;
  pending: boolean;
  onDiscard: () => void;
  onSave: () => void;
  children?: ReactNode;
};

export function RuleFooter({
  dirty,
  ready,
  pending,
  onDiscard,
  onSave,
  children,
}: RuleFooterProps) {
  const t = useTranslations();

  return (
    <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t px-5 py-3.5">
      <span className="text-muted-foreground text-xs">
        {dirty ? t("cleanup.unsaved") : children}
      </span>
      <div className="flex gap-2">
        <Button disabled={!dirty || pending} onClick={onDiscard}>
          {t("cleanup.discard")}
        </Button>
        <Button
          variant="primary"
          disabled={!dirty || !ready || pending}
          onClick={onSave}
        >
          {t("common.save")}
        </Button>
      </div>
      {dirty && <LeaveGuard losing="rule" onLeave={onDiscard} />}
    </div>
  );
}
