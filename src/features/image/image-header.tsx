import { useTranslations } from "next-intl";
import { Badge } from "@/components/ui/badge";
import { CommandBox } from "@/components/ui/command-box";
import { useMe } from "@/features/auth/queries";
import { usePullContext } from "@/features/repo/use-pull-context";
import { useFormat } from "@/hooks/use-format";
import { shortDigest } from "@/lib/format";
import type { ImageDetail, ImagePlatform } from "@/types/api";
import { platformLabel } from "./config";

const APPROXIMATE = "~";

type ImageHeaderProps = {
  name: string;
  tag: string;
  image: ImageDetail | undefined;
  platform: ImagePlatform | undefined;
};

export function ImageHeader({ name, tag, image, platform }: ImageHeaderProps) {
  const t = useTranslations("image");
  const format = useFormat();
  const { data: me } = useMe();
  const context = usePullContext();
  const command =
    platform &&
    me &&
    `docker pull --platform ${platformLabel(platform)} ${me.registryHost}/${name}@${platform.digest}`;
  const others = image?.tags.filter((other) => other !== tag) ?? [];

  function meta({ pushedAt, approximate, pushedBy, pullCount }: ImageDetail) {
    const time = `${approximate ? APPROXIMATE : ""}${format.relative(new Date(pushedAt))}`;
    return pushedBy
      ? t("meta", { time, user: pushedBy, pulls: pullCount })
      : t("metaNoOwner", { time, pulls: pullCount });
  }

  return (
    <div className="flex flex-col gap-2.5">
      <div className="flex flex-wrap items-center gap-2.5">
        <h1 className="font-bold text-2xl tracking-[-0.01em]">
          {name}
          <span className="font-medium text-muted-foreground">:</span>
          <span className="font-code text-[22px]">{tag}</span>
        </h1>
        {others.length > 0 && (
          <>
            <span className="text-[13px] text-muted-foreground">
              {t("alsoTagged")}
            </span>
            {others.map((other) => (
              <Badge
                key={other}
                variant="action"
                className="font-code font-semibold"
              >
                {other}
              </Badge>
            ))}
          </>
        )}
      </div>
      {image && <p className="text-muted-foreground">{meta(image)}</p>}
      {platform && command && (
        <CommandBox
          value={command}
          shown={command.replace(
            platform.digest,
            `sha256:${shortDigest(platform.digest)}…`,
          )}
          copyLabel={t("copyPull")}
          className="w-fit"
        />
      )}
      {platform && (
        <p className="-mt-1 text-muted-foreground text-xs">
          {context([platform])}
        </p>
      )}
    </div>
  );
}
