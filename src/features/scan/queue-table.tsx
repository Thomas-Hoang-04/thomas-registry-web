import { useTranslations } from "next-intl";
import { Badge } from "@/components/ui/badge";
import type { Column } from "@/components/ui/data-table";
import { PlatformChip } from "@/components/ui/platform-chip";
import { Spinner } from "@/components/ui/spinner";
import { platformLabel } from "@/features/image/config";
import type { QueuedCheck } from "@/types/api";
import { CheckTable } from "./check-table";

export function QueueTable({ queue }: { queue: QueuedCheck[] }) {
  const t = useTranslations();

  const columns: Column<QueuedCheck>[] = [
    {
      key: "image",
      header: t("security.col.image"),
      kind: "main",
      cell: ({ ref }) => (
        <span className="inline-block wrap-anywhere font-code font-semibold text-[13px] max-md:pr-10">
          {ref}
        </span>
      ),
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
      key: "reason",
      header: t("security.col.reason"),
      cell: ({ reason, requestedBy }) => (
        <span className="text-muted-foreground">
          {t(`security.reason.${reason}`, { user: requestedBy ?? "" })}
        </span>
      ),
    },
    {
      key: "status",
      header: t("security.col.status"),
      kind: "pin",
      cell: ({ status }) =>
        status === "running" ? (
          <span className="inline-flex items-center gap-2 font-medium text-primary-text">
            <Spinner />
            {t("security.checking")}
          </span>
        ) : (
          <Badge variant="muted">{t("security.waiting")}</Badge>
        ),
    },
  ];

  return (
    <CheckTable
      title={t("security.queue.label")}
      columns={columns}
      rows={queue}
      minWidth={640}
      empty={t("security.queue.empty")}
    />
  );
}
