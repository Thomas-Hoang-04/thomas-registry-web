import { useTranslations } from "next-intl";
import { useId } from "react";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { type Column, DataTable } from "@/components/ui/data-table";
import { Tooltip } from "@/components/ui/tooltip";
import { useFormat } from "@/hooks/use-format";
import { usePages } from "@/hooks/use-pages";
import { cn } from "@/lib/utils";
import type { Removal, RuleKind } from "@/types/api";
import { CountBadge } from "./count-badge";
import { GENERAL_SCOPE, usePreview } from "./queries";
import type { RuleDraft } from "./rule";

const APPROXIMATE = "~";
const RULE_VARIANTS = { general: "primary", custom: "muted" } as const;

type RemovedCardProps = {
  scope: string;
  draft: RuleDraft;
  rule?: RuleKind;
};

export function RemovedCard({ scope, draft, rule }: RemovedCardProps) {
  const t = useTranslations();
  const format = useFormat();
  const id = useId();
  const { data, isError } = usePreview(scope, draft);
  const general = scope === GENERAL_SCOPE;
  const none = data ? t("cleanup.preview.none") : "";
  const title = t("cleanup.preview.label");
  const { rows, pager } = usePages(data ?? [], { title, short: true });

  const columns: Column<Removal>[] = [
    {
      key: "tag",
      header: t("repo.col.tag"),
      kind: general ? undefined : "main",
      cell: ({ tag }) => (
        <span className="font-code font-semibold text-[13px] wrap-break-word">
          {tag}
        </span>
      ),
    },
    {
      key: "pushed",
      header: t("cleanup.col.pushed"),
      nowrap: true,
      cell: ({ pushedAt, approximate }) => (
        <span className="text-muted-foreground">
          <Tooltip
            content={
              approximate
                ? t("cleanup.approx")
                : format.dateTime(new Date(pushedAt))
            }
          >
            {approximate && APPROXIMATE}
            {format.relative(new Date(pushedAt))}
          </Tooltip>
        </span>
      ),
    },
    {
      key: "rule",
      header: t("cleanup.col.rule"),
      kind: "pin",
      cell: (row) => {
        const kind = rule ?? row.rule;
        return (
          <Badge variant={RULE_VARIANTS[kind]}>
            {t(`cleanup.rule.${kind}`)}
          </Badge>
        );
      },
    },
  ];
  if (general)
    columns.unshift({
      key: "repo",
      header: t("cleanup.col.repo"),
      kind: "main",
      cell: ({ repo }) => <span className="font-medium">{repo}</span>,
    });

  return (
    <Card
      role="region"
      aria-labelledby={id}
      aria-live="polite"
      className={cn(
        "flex min-w-0 flex-col self-stretch p-0",
        general ? "flex-[1_1_380px]" : "flex-[1_1_340px]",
      )}
    >
      <div className="flex items-center justify-between gap-3 px-5 pt-5 pb-2">
        <h2 id={id} className="font-semibold text-base">
          {title}
        </h2>
        {data && <CountBadge count={data.length} />}
      </div>
      <DataTable
        columns={columns}
        rows={rows}
        rowKey={({ repo, tag }) => `${repo}:${tag}`}
        minWidth={general ? 420 : 320}
        compact
        empty={isError ? t("error.generic") : none}
      />
      {pager}
    </Card>
  );
}
