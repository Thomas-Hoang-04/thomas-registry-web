import { ChevronLeft, ChevronRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type PaginationProps = {
  title?: string;
  page: number;
  hasNext: boolean;
  onPrevious: () => void;
  onNext: () => void;
};

export function Pagination({
  title,
  page,
  hasNext,
  onPrevious,
  onNext,
}: PaginationProps) {
  const t = useTranslations();

  return (
    <nav
      aria-label={title ? t("a11y.pagesOf", { title }) : t("a11y.pages")}
      className={cn(
        "flex items-center justify-center gap-3",
        title && "mt-auto border-t py-3",
      )}
    >
      <Button disabled={page === 1} onClick={onPrevious}>
        <ChevronLeft aria-hidden />
        {t("common.previous")}
      </Button>
      <span
        aria-live="polite"
        className="min-w-16 text-center text-[13px] text-muted-foreground"
      >
        {t("common.page", { page })}
      </span>
      <Button disabled={!hasNext} onClick={onNext}>
        {t("common.next")}
        <ChevronRight aria-hidden />
      </Button>
    </nav>
  );
}
