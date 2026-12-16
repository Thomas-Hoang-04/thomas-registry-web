import { useTranslations } from "next-intl";
import { Card } from "@/components/ui/card";
import { PullBox } from "@/features/repo/pull-box";
import { useFormat } from "@/hooks/use-format";
import type { RepoDetail } from "@/types/api";

const NONE = "—";

type SummaryCardProps = { name: string; repo: RepoDetail };

export function SummaryCard({ name, repo }: SummaryCardProps) {
  const t = useTranslations();
  const format = useFormat();
  const { lastPushedAt, lastPushedBy } = repo;
  const when = lastPushedAt && format.relative(new Date(lastPushedAt));

  const rows = [
    { term: t("repos.col.tags"), value: repo.tagCount, number: true },
    {
      term: t("repos.col.size"),
      value: format.size(repo.sizeBytes),
      number: true,
    },
    { term: t("repos.col.pulls"), value: repo.pullCount, number: true },
    {
      term: t("readme.summary.lastPush"),
      value:
        when && lastPushedBy
          ? t("readme.summary.lastPushValue", { when, user: lastPushedBy })
          : (when ?? NONE),
      number: false,
    },
  ];

  return (
    <Card
      role="complementary"
      aria-label={t("readme.summary.label")}
      className="flex min-w-0 flex-[1_1_280px] flex-col gap-3.5"
    >
      <PullBox
        name={name}
        repo={repo}
        lineClassName="-mt-2 text-muted-foreground text-xs"
      />
      <dl className="m-0 grid grid-cols-[minmax(90px,auto)_minmax(0,1fr)] gap-x-4 gap-y-2.5 text-[13px]">
        {rows.map(({ term, value, number }) => (
          <div key={term} className="contents">
            <dt className="text-muted-foreground">{term}</dt>
            <dd className={number ? "m-0 font-numbers tabular-nums" : "m-0"}>
              {value}
            </dd>
          </div>
        ))}
      </dl>
    </Card>
  );
}
