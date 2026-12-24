import { useTranslations } from "next-intl";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogCancel } from "@/components/ui/dialog";
import type { RepoRule, RuleFields } from "@/types/api";
import { saveRule } from "./api";
import { ModeField } from "./mode";
import { RemovedStrip } from "./removed-strip";
import { RepoSelect } from "./repo-select";
import { isReady, type RuleDraft } from "./rule";
import { RuleInputs } from "./rule-inputs";
import { useChangeRule } from "./use-change-rule";

type RuleDialogProps = {
  rule?: RepoRule;
  start: RuleFields;
  names: string[];
  onClose: () => void;
};

export function RuleDialog({ rule, start, names, onClose }: RuleDialogProps) {
  const t = useTranslations();
  const [repo, setRepo] = useState(rule?.name ?? names[0]);
  const [draft, setDraft] = useState<RuleDraft>(rule ?? start);
  const [mode, setMode] = useState(rule?.mode ?? "preview");
  const save = useChangeRule("saved", onClose);

  return (
    <Dialog
      open
      onOpenChange={(open) => !open && onClose()}
      width={480}
      title={
        rule ? t("cleanup.custom.editTitle", { repo }) : t("cleanup.custom.add")
      }
      className="gap-4"
      footer={
        <>
          <DialogCancel />
          <Button
            variant="primary"
            disabled={!isReady(draft) || save.isPending}
            onClick={() => {
              if (isReady(draft))
                save.mutate(() => saveRule(repo, mode, draft));
            }}
          >
            {t("common.save")}
          </Button>
        </>
      }
    >
      {!rule && <RepoSelect names={names} value={repo} onChange={setRepo} />}
      <RuleInputs value={draft} onChange={setDraft} />
      <ModeField value={mode} onChange={setMode} />
      <RemovedStrip key={repo} scope={repo} draft={draft} />
    </Dialog>
  );
}
