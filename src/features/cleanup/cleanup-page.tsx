"use client";

import { useTranslations } from "next-intl";
import { useState } from "react";
import type { RepoRule } from "@/types/api";
import { CustomRulesCard } from "./custom-rules-card";
import { GeneralCard } from "./general-card";
import { LoadFailed } from "./load-failed";
import { GENERAL_SCOPE, useRepoNames, useRules } from "./queries";
import { RemovedCard } from "./removed-card";
import { isReady, type RuleDraft } from "./rule";
import { RuleDialog } from "./rule-dialog";
import { TurnOnDialog } from "./turn-on-dialog";
import { UseGeneralDialog } from "./use-general-dialog";

type Open =
  | { kind: "turnOn" | "add" }
  | { kind: "edit"; rule: RepoRule }
  | { kind: "reset"; name: string };

export function CleanupPage() {
  const t = useTranslations("cleanup");
  const { data: rules, isError, refetch } = useRules();
  const { data: names = [] } = useRepoNames();
  const [edited, setEdited] = useState<RuleDraft | null>(null);
  const [open, setOpen] = useState<Open | null>(null);
  const close = () => setOpen(null);
  const saved = rules?.default;
  const draft = edited ?? saved;
  const free = names.filter(
    (name) => !rules?.repos.some((rule) => rule.name === name),
  );

  return (
    <>
      <p className="-mt-1 mb-0 text-muted-foreground">{t("intro")}</p>
      {isError && <LoadFailed onRetry={refetch} />}
      {rules && saved && draft && (
        <>
          <div className="flex flex-wrap items-start gap-5">
            <GeneralCard
              saved={saved}
              draft={draft}
              onChange={setEdited}
              onReset={() => setEdited(null)}
              onTurnOn={() => setOpen({ kind: "turnOn" })}
            />
            <RemovedCard scope={GENERAL_SCOPE} draft={draft} />
          </div>
          <CustomRulesCard
            rules={rules.repos}
            canAdd={free.length > 0}
            onAdd={() => setOpen({ kind: "add" })}
            onEdit={(rule) => setOpen({ kind: "edit", rule })}
            onReset={(name) => setOpen({ kind: "reset", name })}
          />
          {open?.kind === "turnOn" && (
            <TurnOnDialog
              fields={isReady(draft) ? draft : saved}
              onClose={close}
              onDone={() => {
                setEdited(null);
                close();
              }}
            />
          )}
          {open?.kind === "add" && (
            <RuleDialog start={saved} names={free} onClose={close} />
          )}
          {open?.kind === "edit" && (
            <RuleDialog
              rule={open.rule}
              start={saved}
              names={free}
              onClose={close}
            />
          )}
          {open?.kind === "reset" && (
            <UseGeneralDialog repo={open.name} onClose={close} />
          )}
        </>
      )}
    </>
  );
}
