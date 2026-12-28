import { ShieldAlert } from "lucide-react";
import { useTranslations } from "next-intl";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { usePages } from "@/hooks/use-pages";
import { Link } from "@/i18n/navigation";
import type { Overview } from "@/types/api";

type Images = Overview["needsAttention"];

export function AttentionCard({ images }: { images: Images }) {
  const t = useTranslations();
  const title = t("overview.attention.label");
  const { rows, pager } = usePages(images, { title, short: true });

  return (
    <Card className="flex flex-1 flex-col">
      <h2 className="flex items-center gap-2 font-semibold text-sm">
        <ShieldAlert aria-hidden className="size-4 text-destructive-text" />
        {title}
      </h2>
      <p
        className={
          images.length === 0
            ? "m-auto py-6 text-center text-[13px] text-muted-foreground"
            : "mt-0.5 mb-3 text-muted-foreground text-xs"
        }
      >
        {t("overview.attention.text", { count: images.length })}
      </p>
      <ul className="flex flex-col gap-2.5">
        {rows.map(({ repo, tag, critical, high }) => (
          <li
            key={`${repo}:${tag}`}
            className="flex flex-wrap items-center justify-between gap-2 text-[13px]"
          >
            <Link
              href={`/r/${repo}/-/tags/${tag}`}
              className="link font-code text-xs"
            >
              {repo}:{tag}
            </Link>
            <span className="inline-flex gap-1.5">
              {critical > 0 && (
                <Badge variant="danger">
                  {t("security.critical", { count: critical })}
                </Badge>
              )}
              <Badge variant="warning">
                {t("security.high", { count: high })}
              </Badge>
            </span>
          </li>
        ))}
      </ul>
      {pager && <div className="-mx-5 mt-auto -mb-5 pt-4">{pager}</div>}
    </Card>
  );
}
