import { useTranslations } from "next-intl";
import { Card } from "@/components/ui/card";
import { useFormat } from "@/hooks/use-format";
import { Link } from "@/i18n/navigation";
import type { Overview } from "@/types/api";

const MIN_WASH_PERCENT = 4;

export function SpaceChart({ repos }: { repos: Overview["repoSizes"] }) {
  const t = useTranslations("overview");
  const format = useFormat();
  const largest = Math.max(...repos.map((repo) => repo.sizeBytes));

  return (
    <Card className="min-w-0 flex-[2_1_480px]">
      <h2 className="mb-3 font-semibold text-sm">{t("byRepo")}</h2>
      <ol className="flex flex-col gap-1">
        {repos.map(({ name, sizeBytes }) => (
          <li key={name}>
            <Link
              href={`/r/${name}`}
              className="group grid h-8.5 grid-cols-[minmax(0,1fr)_64px] items-center gap-3 rounded-md pr-2.5 text-[13px] hover:bg-sidebar-hover focus-visible:outline-3 focus-visible:outline-ring focus-visible:outline-offset-1"
            >
              <span className="relative flex h-full min-w-0 items-center">
                <span
                  aria-hidden
                  className="absolute inset-y-0 left-0 rounded-md bg-chart-wash"
                  style={{
                    width: `${Math.max((sizeBytes / largest) * 100, MIN_WASH_PERCENT)}%`,
                  }}
                />
                <span className="relative truncate pl-2.5 text-primary-text-hover underline decoration-transparent underline-offset-3 group-hover:decoration-current dark:text-primary-text">
                  {name}
                </span>
              </span>
              <span className="text-right font-numbers text-muted-foreground tabular-nums group-hover:text-foreground">
                {format.size(sizeBytes)}
              </span>
            </Link>
          </li>
        ))}
      </ol>
    </Card>
  );
}
