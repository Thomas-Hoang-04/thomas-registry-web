import { useTranslations } from "next-intl";
import { useState } from "react";
import { Card } from "@/components/ui/card";
import { ToggleGroup } from "@/components/ui/toggle-group";
import { Link } from "@/i18n/navigation";
import type { RuleKind, RuleMode, Rules } from "@/types/api";
import { removeRule, saveRule } from "./api";
import { GeneralSummary } from "./general-summary";
import { ModeField } from "./mode";
import { RemovedCard } from "./removed-card";
import { isReady, type RuleDraft, sameFields } from "./rule";
import { RuleFooter } from "./rule-footer";
import { RuleInputs } from "./rule-inputs";
import { useChangeRule } from "./use-change-rule";

type Choice = { kind: RuleKind; mode: RuleMode; fields: RuleDraft };

type RepoRuleProps = { name: string; rules: Rules };

export function RepoRule({ name, rules }: RepoRuleProps) {
  const t = useTranslations("cleanup");
  const [edits, setEdits] = useState<Partial<Choice>>({});
  const reset = () => setEdits({});
  const change = useChangeRule("saved", reset);
  const own = rules.repos.find((rule) => rule.name === name);
  const saved: Choice = {
    kind: own ? "custom" : "general",
    mode: own?.mode ?? "preview",
    fields: own ?? rules.default,
  };
  const { kind, mode, fields } = { ...saved, ...edits };
  const custom = kind === "custom";
  const dirty =
    kind !== saved.kind ||
    (custom && (mode !== saved.mode || !sameFields(fields, saved.fields)));

  function save() {
    if (!custom) change.mutate(() => removeRule(name));
    else if (isReady(fields)) change.mutate(() => saveRule(name, mode, fields));
  }

  return (
    <div className="flex flex-wrap gap-5">
      <Card className="flex min-w-0 flex-[1_1_420px] flex-col p-0">
        <div className="flex flex-col gap-4.5 p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-semibold text-base">{t("repo.title")}</h2>
            <ToggleGroup<RuleKind>
              label={t("col.rule")}
              value={kind}
              onValueChange={(next) => setEdits({ ...edits, kind: next })}
              options={[
                { value: "general", label: t("rule.general") },
                { value: "custom", label: t("rule.custom") },
              ]}
            />
          </div>
          {custom ? (
            <>
              <RuleInputs
                value={fields}
                onChange={(next) => setEdits({ ...edits, fields: next })}
              />
              <ModeField
                value={mode}
                onChange={(next) => setEdits({ ...edits, mode: next })}
              />
            </>
          ) : (
            <GeneralSummary rule={rules.default} />
          )}
        </div>
        <RuleFooter
          dirty={dirty}
          ready={!custom || isReady(fields)}
          pending={change.isPending}
          onDiscard={reset}
          onSave={save}
        >
          {!custom && (
            <Link
              href="/settings/retention"
              className="link font-medium text-[13px]"
            >
              {t("repo.editGeneral")}
            </Link>
          )}
        </RuleFooter>
      </Card>
      <RemovedCard
        scope={name}
        draft={custom ? fields : rules.default}
        rule={kind}
      />
    </div>
  );
}
