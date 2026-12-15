import { ChevronDown, ChevronRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";

type PlatformToggleProps = {
  tag: string;
  count: number;
  open: boolean;
  onToggle: () => void;
};

export function PlatformToggle({
  tag,
  count,
  open,
  onToggle,
}: PlatformToggleProps) {
  const t = useTranslations("repo");

  if (count < 2) return <span className="inline-block w-7 max-md:hidden" />;
  return (
    <Button
      variant="ghost"
      size="icon"
      className="size-7"
      aria-label={t("showPlatforms", { tag })}
      aria-expanded={open}
      onClick={onToggle}
    >
      {open ? <ChevronDown /> : <ChevronRight />}
    </Button>
  );
}
