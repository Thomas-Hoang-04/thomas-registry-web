import { useTranslations } from "next-intl";
import { Badge } from "@/components/ui/badge";
import { CommandBox } from "@/components/ui/command-box";
import { useMe } from "@/features/auth/queries";
import { useFormat } from "@/hooks/use-format";
import type { ImageDetail } from "@/types/api";

const APPROXIMATE = "~";

type ImageHeaderProps = {
  name: string;
  tag: string;
  image: ImageDetail | undefined;
};

export function ImageHeader({ name, tag, image }: ImageHeaderProps) {
  const t = useTranslations("image");
  const format = useFormat();
  const { data: me } = useMe();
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
      {image && me && (
        <CommandBox
          value={`docker pull ${me.registryHost}/${name}@${image.digest}`}
          copyLabel={t("copyPull")}
          className="w-fit"
        />
      )}
    </div>
  );
}
