import { useTranslations } from "next-intl";
import { Card } from "@/components/ui/card";
import type { Rule, RuleMode } from "@/types/api";
import { saveRule } from "./api";
import { ModeToggle } from "./mode";
import { GENERAL_SCOPE } from "./queries";
import { isReady, type RuleDraft, sameFields } from "./rule";
import { RuleFooter } from "./rule-footer";
import { RuleInputs } from "./rule-inputs";
import { useChangeRule } from "./use-change-rule";

type GeneralCardProps = {
  saved: Rule;
  draft: RuleDraft;
  onChange: (draft: RuleDraft) => void;
  onReset: () => void;
  onTurnOn: () => void;
};

export function GeneralCard({
  saved,
  draft,
  onChange,
  onReset,
  onTurnOn,
}: GeneralCardProps) {
  const t = useTranslations("cleanup");
  const save = useChangeRule("saved", onReset);
  const turnOff = useChangeRule("isPreview");
  const pending = save.isPending || turnOff.isPending;

  function pick(mode: RuleMode) {
    if (mode === "live") onTurnOn();
    else turnOff.mutate(() => saveRule(GENERAL_SCOPE, "preview", saved));
  }

  return (
    <Card className="flex min-w-0 flex-[1_1_420px] flex-col p-0">
      <div className="flex flex-col gap-4.5 p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-semibold text-base">{t("general")}</h2>
          <ModeToggle value={saved.mode} onChange={pick} disabled={pending} />
        </div>
        <RuleInputs value={draft} onChange={onChange} />
      </div>
      <RuleFooter
        dirty={!sameFields(draft, saved)}
        ready={isReady(draft)}
        pending={pending}
        onDiscard={onReset}
        onSave={() => {
          if (isReady(draft))
            save.mutate(() => saveRule(GENERAL_SCOPE, saved.mode, draft));
        }}
      />
    </Card>
  );
}
