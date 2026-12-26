import { useTranslations } from "next-intl";
import { Badge } from "@/components/ui/badge";
import { Link } from "@/i18n/navigation";
import type { RepoTag, Vulns } from "@/types/api";
import { vulnBadges } from "./tags";

const LATEST = "latest";

type TagNameProps = { row: RepoTag; href: string };

export function TagName({ row, href }: TagNameProps) {
  const t = useTranslations("repo");

  if (row.kind === "artifact")
    return (
      <span className="inline-flex flex-wrap items-center gap-2">
        <span className="font-code font-semibold text-[13px] wrap-anywhere">
          {row.tag}
        </span>
        <Badge variant="muted">{t("artifact")}</Badge>
      </span>
    );
  if (row.tag === LATEST)
    return (
      <Link href={href}>
        <Badge variant="action" className="font-code font-semibold">
          {row.tag}
        </Badge>
      </Link>
    );
  return (
    <Link href={href} className="link font-code font-semibold text-[13px]">
      {row.tag}
    </Link>
  );
}

type SecurityBadgesProps = { vulns: Vulns; href: string };

export function SecurityBadges({ vulns, href }: SecurityBadgesProps) {
  const t = useTranslations();
  const badges = vulnBadges(vulns).map(({ variant, key, count }) => ({
    variant,
    text: t(`security.${key}`, { count }),
  }));

  return (
    <Link href={href} className="relative inline-flex flex-wrap gap-1.5">
      <span className="sr-only">
        {t("repo.securityLabel", {
          badges: badges.map(({ text }) => text).join(", "),
        })}
      </span>
      {badges.map(({ variant, text }) => (
        <Badge key={text} variant={variant} aria-hidden>
          {text}
        </Badge>
      ))}
    </Link>
  );
}
