import { TriangleAlert } from "lucide-react";
import { useTranslations } from "next-intl";
import { Badge } from "@/components/ui/badge";
import { Tooltip } from "@/components/ui/tooltip";
import { AccountName } from "@/features/auth/account-name";
import { useMe } from "@/features/auth/queries";
import { MASK } from "@/lib/format";
import type { ActivityRow } from "@/types/api";

const NONE = "—";

export function ActorCell({ action, actor, unexpected }: ActivityRow) {
  const t = useTranslations("activity");
  const { data: me } = useMe();

  if (action === "cleanup")
    return <span className="text-muted-foreground">{t("auto")}</span>;
  if (action === "pull" && me && !me.admin)
    return (
      <Tooltip content={t("hiddenTip")}>
        <span className="text-muted-foreground">
          <span aria-hidden>{MASK}</span>
          <span className="sr-only">{t("hidden")}</span>
        </span>
      </Tooltip>
    );
  if (!actor) return <span className="text-muted-foreground">{NONE}</span>;
  return (
    <span className="inline-flex flex-wrap items-center gap-2">
      <AccountName name={actor} />
      {unexpected && (
        <Tooltip content={t(`unexpected.${unexpected}`)}>
          <button
            type="button"
            aria-description={t(`unexpected.${unexpected}`)}
            className="cursor-default rounded-full focus-visible:outline-3 focus-visible:outline-ring focus-visible:outline-offset-1"
          >
            <Badge variant="warning">
              <TriangleAlert aria-hidden className="size-3" />
              {t("unexpected.label")}
            </Badge>
          </button>
        </Tooltip>
      )}
    </span>
  );
}
