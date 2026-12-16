import { useTranslations } from "next-intl";
import { CommandBox } from "@/components/ui/command-box";
import { useMe } from "@/features/auth/queries";
import type { RepoDetail } from "@/types/api";
import { usePullContext } from "./use-pull-context";

const LATEST = "latest";

type PullBoxProps = {
  name: string;
  repo: RepoDetail | undefined;
  lineClassName: string;
};

export function PullBox({ name, repo, lineClassName }: PullBoxProps) {
  const t = useTranslations("repo");
  const { data: me } = useMe();
  const context = usePullContext();
  const latest = repo?.tags.find(({ tag }) => tag === LATEST);
  const line = latest && context(latest.platforms);

  if (!me) return null;
  return (
    <>
      <CommandBox
        value={`docker pull ${me.registryHost}/${name}`}
        copyLabel={t("copyPull")}
      />
      {line && <p className={lineClassName}>{line}</p>}
    </>
  );
}
