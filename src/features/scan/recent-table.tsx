import { useTranslations } from "next-intl";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { Column } from "@/components/ui/data-table";
import { PlatformChip } from "@/components/ui/platform-chip";
import { platformLabel } from "@/features/image/config";
import { vulnBadges } from "@/features/repo/tags";
import { useFormat } from "@/hooks/use-format";
import { Link } from "@/i18n/navigation";
import type { RecentCheck } from "@/types/api";
import { REASON_KEYS, splitRef } from "./check";
import { CheckTable } from "./check-table";
import { useRetryCheck } from "./queries";

const NO_COUNTS = { critical: 0, high: 0 };

export function RecentTable({ recent }: { recent: RecentCheck[] }) {
  const t = useTranslations();
  const format = useFormat();
  const retry = useRetryCheck();

  const columns: Column<RecentCheck>[] = [
    {
      key: "image",
      header: t("security.col.image"),
      kind: "main",
      cell: ({ ref }) => {
        const { name, tag } = splitRef(ref);
        return (
          <Link
            href={`/r/${name}/-/tags/${tag}`}
            className="link wrap-anywhere font-code font-semibold text-[13px]"
          >
            {ref}
          </Link>
        );
      },
    },
    {
      key: "platform",
      header: t("repo.col.platforms"),
      cell: ({ platform }) => (
        <PlatformChip arch={platform.arch}>
          {platformLabel(platform)}
        </PlatformChip>
      ),
    },
    {
      key: "result",
      header: t("security.col.result"),
      cell: ({ counts, error }) => (
        <>
          <span className="inline-flex flex-wrap gap-1.5">
            {vulnBadges({
              ...(counts ?? NO_COUNTS),
              status: error ? "failed" : "done",
            }).map(({ variant, key, count }) => (
              <Badge key={key} variant={variant}>
                {t(`security.${key}`, { count })}
              </Badge>
            ))}
          </span>
          {error && (
            <div className="mt-1 text-destructive-text text-xs">
              {t(`security.${REASON_KEYS[error]}`)}
            </div>
          )}
        </>
      ),
    },
    {
      key: "took",
      header: t("security.col.took"),
      numeric: true,
      cell: ({ tookMs }) => format.took(tookMs),
    },
    {
      key: "finished",
      header: t("security.col.finished"),
      nowrap: true,
      cell: ({ finishedAt }) => (
        <span className="text-muted-foreground">
          {format.finished(new Date(finishedAt))}
        </span>
      ),
    },
    {
      key: "actions",
      header: t("a11y.actions"),
      kind: "act",
      cell: (check) =>
        check.error && (
          <Button
            size="sm"
            disabled={
              retry.isPending && retry.variables.digest === check.digest
            }
            onClick={() => retry.mutate(check)}
          >
            {t("common.retry")}
          </Button>
        ),
    },
  ];

  return (
    <CheckTable
      title={t("security.recent")}
      columns={columns}
      rows={recent}
      minWidth={760}
      empty={t("security.notChecked")}
    />
  );
}
