import { useTranslations } from "next-intl";
import { Card } from "@/components/ui/card";
import { code } from "@/components/ui/code";
import { CodePill } from "@/components/ui/code-pill";
import { CopyButton } from "@/components/ui/copy-button";
import { type Column, DataTable } from "@/components/ui/data-table";
import { PlatformChip } from "@/components/ui/platform-chip";
import { RowMenu } from "@/components/ui/row-menu";
import { Tooltip } from "@/components/ui/tooltip";
import { AccountName } from "@/features/auth/account-name";
import { platformLabel } from "@/features/image/config";
import { useFormat } from "@/hooks/use-format";
import { cn } from "@/lib/utils";
import type { RepoTag } from "@/types/api";
import { CheckAgain } from "./check-again";
import { PlatformToggle } from "./platform-toggle";
import { SecurityBadges, TagName } from "./tag-cells";
import { checkDigests, type TagRowItem } from "./tags";

const APPROXIMATE = "~";
const NONE = "—";

type TagsTableProps = {
  name: string;
  host: string;
  rows: TagRowItem[];
  opened: Set<string>;
  onToggle: (tag: string) => void;
  checking: string[];
  onCheck: (row: TagRowItem) => void;
  onRemoveTag: (row: RepoTag) => void;
  onDeleteImage: (row: RepoTag) => void;
};

export function TagsTable({
  name,
  host,
  rows,
  opened,
  onToggle,
  checking,
  onCheck,
  onRemoveTag,
  onDeleteImage,
}: TagsTableProps) {
  const t = useTranslations();
  const format = useFormat();

  function imageHref(tag: string) {
    return `/r/${name}/-/tags/${tag}`;
  }

  function pullCommand({ tag, platform }: TagRowItem) {
    return platform
      ? `docker pull --platform ${platformLabel(platform)} ${host}/${name}@${platform.digest}`
      : `docker pull ${host}/${name}:${tag.tag}`;
  }

  const columns: Column<TagRowItem>[] = [
    {
      key: "tag",
      header: t("repo.col.tag"),
      kind: "main",
      cell: ({ tag, platform }) =>
        platform ? (
          <span className="inline-flex items-center pl-8.5 max-md:pl-3">
            <PlatformChip arch={platform.arch}>
              {platformLabel(platform)}
            </PlatformChip>
          </span>
        ) : (
          <span className="inline-flex items-center gap-1.5">
            <PlatformToggle
              tag={tag.tag}
              count={tag.platforms.length}
              open={opened.has(tag.tag)}
              onToggle={() => onToggle(tag.tag)}
            />
            <TagName row={tag} href={imageHref(tag.tag)} />
            {tag.platforms.length > 1 && (
              <span className="text-muted-foreground text-xs md:hidden">
                {t("repo.platforms", { count: tag.platforms.length })}
              </span>
            )}
          </span>
        ),
    },
    {
      key: "id",
      header: t("repo.col.id"),
      cell: ({ tag, platform }) => (
        <CodePill>{platform ? platform.digest : tag.digest}</CodePill>
      ),
    },
    {
      key: "platforms",
      header: t("repo.col.platforms"),
      cell: ({ tag, platform }) => {
        if (platform) return null;
        if (tag.kind === "artifact")
          return <span className="text-muted-foreground">{NONE}</span>;
        return (
          <span className="inline-flex flex-wrap gap-1.5">
            {tag.platforms.map(({ arch, digest }) => (
              <PlatformChip key={digest} arch={arch}>
                {arch}
              </PlatformChip>
            ))}
          </span>
        );
      },
    },
    {
      key: "size",
      header: t("repo.col.size"),
      numeric: true,
      cell: ({ tag, platform }) => format.size((platform ?? tag).sizeBytes),
    },
    {
      key: "pulls",
      header: t("repo.col.pulls"),
      numeric: true,
      cell: ({ tag, platform }) => (platform ? null : tag.pullCount),
    },
    {
      key: "security",
      header: t("repo.col.security"),
      cell: (row) => {
        const { tag, platform } = row;
        const { vulns, canCheck } = platform ?? tag;
        return vulns ? (
          <span className="inline-flex flex-wrap items-center gap-1">
            <SecurityBadges vulns={vulns} href={imageHref(tag.tag)} />
            {canCheck && (
              <CheckAgain
                target={platform ? platformLabel(platform) : tag.tag}
                checking={checkDigests(row).some((digest) =>
                  checking.includes(digest),
                )}
                onCheck={() => onCheck(row)}
              />
            )}
          </span>
        ) : (
          <span className="text-muted-foreground">{NONE}</span>
        );
      },
    },
    {
      key: "pushed",
      header: t("repo.col.pushed"),
      cell: ({ tag, platform }) =>
        platform ? null : (
          <div className="whitespace-nowrap">
            <Tooltip
              content={
                tag.approximate
                  ? t("repo.approxTip")
                  : format.dateTime(new Date(tag.pushedAt))
              }
            >
              {tag.approximate && APPROXIMATE}
              {format.relative(new Date(tag.pushedAt))}
            </Tooltip>
            {tag.pushedBy && (
              <div className="text-muted-foreground text-xs">
                <AccountName name={tag.pushedBy}>
                  {t("repos.by", { user: tag.pushedBy })}
                </AccountName>
              </div>
            )}
          </div>
        ),
    },
    {
      key: "actions",
      header: t("a11y.actions"),
      kind: "act",
      cell: (row) => (
        <span className="inline-flex gap-1">
          <CopyButton
            value={pullCommand(row)}
            label={t("repo.copyPullFor", { tag: row.tag.tag })}
            tip={{
              idle: t("repo.copyPull"),
              copied: t.rich("repo.copyTip.copied", { host, code }),
            }}
          />
          {!row.platform &&
            (row.tag.canRemoveTag || row.tag.canDeleteImage) && (
              <RowMenu
                label={t("repo.deleteOptions", { tag: row.tag.tag })}
                onRemoveTag={
                  row.tag.canRemoveTag ? () => onRemoveTag(row.tag) : undefined
                }
                onDeleteImage={
                  row.tag.canDeleteImage
                    ? () => onDeleteImage(row.tag)
                    : undefined
                }
              />
            )}
        </span>
      ),
    },
  ];

  return (
    <Card className="p-0">
      <DataTable
        columns={columns}
        rows={rows}
        rowKey={({ tag, platform }) =>
          platform ? `${tag.tag}/${platform.digest}` : tag.tag
        }
        rowClassName={({ platform }) => cn(platform && "bg-platform-row")}
        minWidth={980}
        empty={t("repo.noTags")}
      />
    </Card>
  );
}
