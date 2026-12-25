"use client";

import { notFound } from "next/navigation";
import { StaleAlert } from "@/components/layout/stale-alert";
import { useRepo } from "@/features/repo/queries";
import { RepoHeader } from "@/features/repo/repo-header";
import { isNotFound } from "@/lib/not-found";
import { useReadme } from "./queries";
import { ReadmeCard } from "./readme-card";
import { SummaryCard } from "./summary-card";

export function OverviewPage({ name }: { name: string }) {
  const { data: repo, error } = useRepo(name);
  const { data: readme, error: readmeError } = useReadme(name);

  if (isNotFound(error) || isNotFound(readmeError)) notFound();

  return (
    <div className="flex flex-col gap-5 max-md:gap-4">
      <StaleAlert stale={repo?.stale} />
      <RepoHeader name={name} summary={repo} />
      <div className="flex flex-row-reverse flex-wrap items-start gap-5">
        {repo && <SummaryCard name={name} repo={repo} />}
        {readme && <ReadmeCard name={name} readme={readme} />}
      </div>
    </div>
  );
}
