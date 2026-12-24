"use client";

import { notFound } from "next/navigation";
import { useTranslations } from "next-intl";
import { Notice } from "@/components/layout/notice";
import { StaleAlert } from "@/components/layout/stale-alert";
import { useMe } from "@/features/auth/queries";
import { PullBox } from "@/features/repo/pull-box";
import { useRepo } from "@/features/repo/queries";
import { RepoHeader } from "@/features/repo/repo-header";
import { isNotFound } from "@/lib/not-found";
import { LoadFailed } from "./load-failed";
import { useRules } from "./queries";
import { RepoRule } from "./repo-rule";

export function RepoCleanupPage({ name }: { name: string }) {
  const { data: me } = useMe();
  if (!me) return null;
  if (!me.admin) return <Notice kind="adminsOnly" />;
  return <RepoCleanup name={name} />;
}

function RepoCleanup({ name }: { name: string }) {
  const t = useTranslations("cleanup");
  const { data: repo, error } = useRepo(name);
  const { data: rules, isError, refetch } = useRules();

  if (isNotFound(error)) notFound();

  return (
    <div className="flex flex-col gap-5 max-md:gap-4">
      <StaleAlert stale={repo?.stale} />
      <RepoHeader
        name={name}
        summary={repo}
        aside={
          <PullBox
            name={name}
            repo={repo}
            lineClassName="-mt-2.5 basis-full text-right text-muted-foreground text-xs"
          />
        }
      />
      <p className="-mt-1 mb-0 text-muted-foreground">{t("intro")}</p>
      {isError && <LoadFailed onRetry={refetch} />}
      {rules && <RepoRule name={name} rules={rules} />}
    </div>
  );
}
