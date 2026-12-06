import { ChevronRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { Fragment } from "react";
import { Link } from "@/i18n/navigation";

type BreadcrumbProps = {
  trail: { label: string; href: string }[];
  current: string;
};

export function Breadcrumb({ trail, current }: BreadcrumbProps) {
  const t = useTranslations("a11y");

  return (
    <nav
      aria-label={t("breadcrumb")}
      className="flex flex-wrap items-center gap-1.5 text-[13px] text-muted-foreground"
    >
      {trail.map(({ label, href }) => (
        <Fragment key={href}>
          <Link href={href} className="link">
            {label}
          </Link>
          <ChevronRight aria-hidden className="size-3.5 shrink-0" />
        </Fragment>
      ))}
      <span aria-current="page" className="text-foreground">
        {current}
      </span>
    </nav>
  );
}
