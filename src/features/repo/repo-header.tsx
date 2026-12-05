import { Activity, RotateCcwClock, Tag } from "lucide-react";
import { useTranslations } from "next-intl";
import { Breadcrumb } from "@/components/layout/breadcrumb";
import { CommandBox } from "@/components/ui/command-box";
import { type NavTab, SegmentedNav } from "@/components/ui/segmented-nav";
import { useMe } from "@/features/auth/queries";
import { useFormat } from "@/hooks/use-format";
import type { RepoSummary } from "@/types/api";

type RepoHeaderProps = {
  name: string;
  summary: RepoSummary | undefined;
};

export function RepoHeader({ name, summary }: RepoHeaderProps) {
  const t = useTranslations();
  const format = useFormat();
  const { data: me } = useMe();
  const base = `/r/${name}`;

  const tabs: NavTab[] = [
    { href: base, label: t("repo.tab.tags"), icon: Tag },
    {
      href: `${base}/-/activity`,
      label: t("repo.tab.activity"),
      icon: Activity,
    },
  ];
  if (me?.admin)
    tabs.push({
      href: `${base}/-/cleanup`,
      label: t("repo.tab.cleanup.label"),
      shortLabel: t("repo.tab.cleanup.short"),
      icon: RotateCcwClock,
    });

  return (
    <>
      <Breadcrumb
        trail={[{ label: t("nav.repositories"), href: "/repos" }]}
        current={name}
      />
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="min-w-0">
          <h1 className="font-bold text-2xl tracking-[-0.01em]">{name}</h1>
          {summary && (
            <p className="mt-1 text-muted-foreground">
              {t("repo.summary", {
                tags: summary.tagCount,
                size: format.size(summary.sizeBytes),
                pulls: summary.pullCount,
              })}
            </p>
          )}
        </div>
        {me && (
          <CommandBox
            value={`docker pull ${me.registryHost}/${name}`}
            copyLabel={t("repo.copyPull")}
          />
        )}
      </div>
      <SegmentedNav label={t("repo.sections")} tabs={tabs} />
    </>
  );
}
