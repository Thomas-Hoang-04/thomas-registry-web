import { useTranslations } from "next-intl";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { type Column, DataTable } from "@/components/ui/data-table";
import { Tooltip } from "@/components/ui/tooltip";
import { AccountName } from "@/features/auth/account-name";
import { useFormat } from "@/hooks/use-format";
import { Link } from "@/i18n/navigation";
import type { Overview } from "@/types/api";

type Push = Overview["recentPushes"][number];

export function RecentPushes({ pushes }: { pushes: Push[] }) {
  const t = useTranslations("overview.recent");
  const format = useFormat();

  const columns: Column<Push>[] = [
    {
      key: "image",
      header: t("image"),
      kind: "main",
      cell: ({ repo, tag, alsoLatest }) => (
        <>
          <Link
            href={`/r/${repo}/-/tags/${tag}`}
            className="link font-semibold"
          >
            {repo}:{tag}
          </Link>
          {alsoLatest && (
            <Badge variant="action" className="ml-2 font-code font-semibold">
              latest
            </Badge>
          )}
        </>
      ),
    },
    {
      key: "by",
      header: t("by"),
      cell: ({ pushedBy }) => <AccountName name={pushedBy} />,
    },
    {
      key: "when",
      header: t("when"),
      cell: ({ pushedAt }) => (
        <Tooltip content={format.dateTime(new Date(pushedAt))}>
          <span className="text-muted-foreground">
            {format.relative(new Date(pushedAt))}
          </span>
        </Tooltip>
      ),
    },
  ];

  return (
    <Card className="p-0">
      <div className="flex items-center justify-between gap-3 px-5 pt-4 pb-1">
        <h2 className="font-semibold text-sm">{t("label")}</h2>
        <Link href="/activity" className="link font-medium text-[13px]">
          {t("all")}
        </Link>
      </div>
      <DataTable
        columns={columns}
        rows={pushes}
        rowKey={({ repo, tag }) => `${repo}:${tag}`}
        minWidth={520}
        empty={null}
      />
    </Card>
  );
}
