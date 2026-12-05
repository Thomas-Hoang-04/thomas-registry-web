import { useTranslations } from "next-intl";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { CodePill } from "@/components/ui/code-pill";
import { CopyButton } from "@/components/ui/copy-button";
import { type Column, DataTable } from "@/components/ui/data-table";
import { Tooltip } from "@/components/ui/tooltip";
import { useFormat } from "@/hooks/use-format";
import type { RepoTag } from "@/types/api";
import { SecurityBadges, TagName } from "./tag-cells";
import { sameAs } from "./tags";

const APPROXIMATE = "~";
const NONE = "—";

type TagsTableProps = {
  name: string;
  host: string;
  tags: RepoTag[];
  shown: RepoTag[];
};

export function TagsTable({ name, host, tags, shown }: TagsTableProps) {
  const t = useTranslations();
  const format = useFormat();

  function imageHref(tag: string) {
    return `/r/${name}/-/tags/${tag}`;
  }

  const columns: Column<RepoTag>[] = [
    {
      key: "tag",
      header: t("repo.col.tag"),
      kind: "main",
      cell: (row) => <TagName row={row} href={imageHref(row.tag)} />,
    },
    {
      key: "id",
      header: t("repo.col.id"),
      cell: (row) => {
        const also = sameAs(tags, row);
        return (
          <>
            <CodePill>{row.digest}</CodePill>
            {also && (
              <div className="mt-1 text-muted-foreground text-xs">
                {t("repo.sameAs", { tag: also })}
              </div>
            )}
          </>
        );
      },
    },
    {
      key: "platforms",
      header: t("repo.col.platforms"),
      cell: ({ kind, platforms }) =>
        kind === "artifact" ? (
          <span className="text-muted-foreground">{NONE}</span>
        ) : (
          <span className="inline-flex flex-wrap gap-1.5">
            {platforms.map(({ os, arch, variant }) => (
              <Badge key={`${os}/${arch}/${variant}`} variant="primary">
                {arch}
              </Badge>
            ))}
          </span>
        ),
    },
    {
      key: "size",
      header: t("repo.col.size"),
      numeric: true,
      cell: ({ sizeBytes }) => format.size(sizeBytes),
    },
    {
      key: "pulls",
      header: t("repo.col.pulls"),
      numeric: true,
      cell: ({ pullCount }) => pullCount,
    },
    {
      key: "security",
      header: t("repo.col.security"),
      cell: ({ tag, vulns }) =>
        vulns ? (
          <SecurityBadges vulns={vulns} href={imageHref(tag)} />
        ) : (
          <span className="text-muted-foreground">{NONE}</span>
        ),
    },
    {
      key: "pushed",
      header: t("repo.col.pushed"),
      cell: ({ pushedAt, pushedBy, approximate }) => (
        <div className="whitespace-nowrap">
          <Tooltip content={format.dateTime(new Date(pushedAt))}>
            {approximate && APPROXIMATE}
            {format.relative(new Date(pushedAt))}
          </Tooltip>
          {pushedBy && (
            <div className="text-muted-foreground text-xs">
              {t("repos.by", { user: pushedBy })}
            </div>
          )}
        </div>
      ),
    },
    {
      key: "actions",
      header: t("a11y.actions"),
      kind: "act",
      cell: ({ tag }) => (
        <CopyButton
          value={`docker pull ${host}/${name}:${tag}`}
          label={t("repo.copyPullFor", { tag })}
        />
      ),
    },
  ];

  return (
    <Card className="p-0">
      <DataTable
        columns={columns}
        rows={shown}
        rowKey={({ tag }) => tag}
        minWidth={940}
        empty={t("repo.noTags")}
      />
    </Card>
  );
}
