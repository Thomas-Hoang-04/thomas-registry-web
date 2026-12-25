import { ChevronDown, ChevronRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { type ReactNode, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { type Column, DataTable } from "@/components/ui/data-table";
import type { Counts, Finding } from "@/types/api";
import { findingKey } from "./check";
import { FindingDetail } from "./finding-detail";

const NONE = "—";
const LEVEL_BADGE: Record<
  keyof Counts,
  "danger" | "warning" | "info" | "muted"
> = { critical: "danger", high: "warning", medium: "info", low: "muted" };

type FindingsTableProps = { findings: Finding[]; empty: ReactNode };

export function FindingsTable({ findings, empty }: FindingsTableProps) {
  const t = useTranslations();
  const [opened, setOpened] = useState<string | null>(null);

  const columns: Column<Finding>[] = [
    {
      key: "details",
      header: t("image.details"),
      kind: "lead",
      width: "1%",
      cell: (finding) => {
        const key = findingKey(finding);
        const open = opened === key;
        return (
          <Button
            variant="ghost"
            size="icon"
            className="size-7"
            aria-label={t("image.showIssue", { id: finding.id })}
            aria-expanded={open}
            onClick={() => setOpened(open ? null : key)}
          >
            {open ? <ChevronDown /> : <ChevronRight />}
          </Button>
        );
      },
    },
    {
      key: "issue",
      header: t("image.col.issue"),
      kind: "main",
      nowrap: true,
      cell: ({ id, url }) =>
        url ? (
          <a
            href={url}
            target="_blank"
            rel="noreferrer"
            className="link font-code font-semibold text-[13px]"
          >
            {id}
          </a>
        ) : (
          <span className="font-code font-semibold text-[13px]">{id}</span>
        ),
    },
    {
      key: "level",
      header: t("image.col.level"),
      kind: "pin",
      cell: ({ severity }) => (
        <Badge variant={LEVEL_BADGE[severity]}>
          {t(`severity.${severity}`)}
        </Badge>
      ),
    },
    {
      key: "package",
      header: t("image.col.package"),
      kind: "wide",
      cell: ({ pkg }) => (
        <code className="wrap-anywhere font-code text-[13px]">{pkg}</code>
      ),
    },
    {
      key: "installed",
      header: t("image.col.yourVersion"),
      cell: ({ installed }) => (
        <code className="wrap-break-word font-code text-[13px]">
          {installed || NONE}
        </code>
      ),
    },
    {
      key: "fixed",
      header: t("image.col.fixedIn"),
      cell: ({ fixed, installed }) =>
        fixed ? (
          <code className="wrap-break-word font-code text-[13px] text-success">
            {fixed}
          </code>
        ) : (
          <span className="text-muted-foreground">
            {installed ? t("image.noFix") : NONE}
          </span>
        ),
    },
    {
      key: "title",
      header: t("image.col.description"),
      kind: "wide",
      cell: ({ title }) => title ?? NONE,
    },
  ];

  return (
    <DataTable
      columns={columns}
      rows={findings}
      rowKey={findingKey}
      minWidth={900}
      empty={empty}
      compact
      detail={(finding) =>
        findingKey(finding) === opened && <FindingDetail finding={finding} />
      }
    />
  );
}
