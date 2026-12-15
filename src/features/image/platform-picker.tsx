import { useTranslations } from "next-intl";
import { Badge } from "@/components/ui/badge";
import { ToggleGroup } from "@/components/ui/toggle-group";
import { cn } from "@/lib/utils";
import type { ImagePlatform } from "@/types/api";
import { platformLabel } from "./config";

const DOTS: Record<string, string> = {
  amd64: "bg-primary",
  arm64: "bg-platform-arm-text",
};

type PlatformPickerProps = {
  platforms: ImagePlatform[];
  attestations: number;
  value: string;
  onValueChange: (digest: string) => void;
};

export function PlatformPicker({
  platforms,
  attestations,
  value,
  onValueChange,
}: PlatformPickerProps) {
  const t = useTranslations("image");
  const options = platforms.map((platform) => ({
    value: platform.digest,
    label: (
      <>
        <span
          aria-hidden="true"
          className={cn(
            "size-2 rounded-full",
            platform.digest === value
              ? "bg-current"
              : (DOTS[platform.arch] ?? "bg-border"),
          )}
        />
        {platformLabel(platform)}
      </>
    ),
  }));

  return (
    <div className="flex flex-wrap items-center gap-2.5">
      <ToggleGroup
        label={t("platform")}
        value={value}
        onValueChange={onValueChange}
        options={options}
      />
      {attestations > 0 && (
        <Badge variant="muted">
          {t("attestations", { count: attestations })}
        </Badge>
      )}
    </div>
  );
}
