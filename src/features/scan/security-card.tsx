import { ScanSearch, ShieldCheck } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { LoadFailed } from "@/features/cleanup/load-failed";
import { usePages } from "@/hooks/use-pages";
import type { ImageDetail } from "@/types/api";
import { type FindingFilters, isOpen, visibleFindings } from "./check";
import { FindingsTable } from "./findings-table";
import { FindingsToolbar } from "./findings-toolbar";
import { useRequestCheck, useScan } from "./queries";
import { ReportMenu } from "./report/report-menu";
import { ScanLine } from "./scan-line";

type SecurityCardProps = {
  name: string;
  tag: string;
  image: ImageDetail;
  digest: string;
  canCheck: boolean;
};

export function SecurityCard({
  name,
  tag,
  image,
  digest,
  canCheck,
}: SecurityCardProps) {
  const t = useTranslations();
  const { data: scan, isError, refetch } = useScan(name, digest);
  const check = useRequestCheck(name);
  const [filters, setFilters] = useState<FindingFilters>({
    levels: ["critical", "high"],
    fixable: false,
    pkg: "",
  });

  const title = t("image.security");
  const { rows, pager } = usePages(
    visibleFindings(scan?.findings ?? [], filters),
    { title, resetKey: JSON.stringify([digest, filters]) },
  );

  if (!scan) return isError && <LoadFailed onRetry={refetch} />;

  const waiting = isOpen(scan) || check.isPending;

  function label() {
    if (waiting) return t("image.checkingSoon");
    return scan?.error ? t("common.retry") : t("image.checkNow");
  }

  return (
    <section aria-label={t("image.vulnerabilities")}>
      <Card className="p-0">
        <div className="flex flex-wrap items-center justify-between gap-3 px-5 pt-4 pb-3">
          <div>
            <h2 className="font-semibold text-sm">{title}</h2>
            <ScanLine scan={scan} />
          </div>
          <div className="flex flex-wrap gap-2">
            {scan.counts && <ReportMenu name={name} tag={tag} image={image} />}
            {canCheck && (
              <Button
                disabled={waiting}
                onClick={() =>
                  check.mutate({ target: { digest }, digests: [digest] })
                }
              >
                <ScanSearch />
                {label()}
              </Button>
            )}
          </div>
        </div>
        {scan.counts && scan.findings.length === 0 && (
          <p className="flex items-center justify-center gap-2 border-t px-4 py-10 text-muted-foreground">
            <ShieldCheck aria-hidden className="size-4 text-success" />
            {t("security.ok")}
          </p>
        )}
        {scan.counts && scan.findings.length > 0 && (
          <>
            <FindingsToolbar
              counts={scan.counts}
              filters={filters}
              onChange={setFilters}
            />
            <div className="border-t">
              <FindingsTable
                findings={rows}
                empty={
                  filters.levels.length > 0
                    ? t("image.noIssuesAtLevels")
                    : t("image.pickLevel")
                }
              />
            </div>
            {pager}
          </>
        )}
      </Card>
    </section>
  );
}
