"use client";

import { notFound } from "next/navigation";
import { useState } from "react";
import { StaleAlert } from "@/components/layout/stale-alert";
import { Panel } from "@/components/ui/panel";
import { PullBox } from "@/features/repo/pull-box";
import { useRepo } from "@/features/repo/queries";
import { RepoHeader } from "@/features/repo/repo-header";
import { isNotFound } from "@/lib/not-found";
import { ActionFilterOptions } from "./action-filter";
import { ActivityList } from "./activity-list";
import { type ActionFilter, ALL } from "./queries";

export function RepoActivityPage({ name }: { name: string }) {
  const { data, error } = useRepo(name);
  const [action, setAction] = useState<ActionFilter>(ALL);

  if (isNotFound(error)) notFound();

  return (
    <div className="flex flex-col gap-5 max-md:gap-4">
      <StaleAlert stale={data?.stale} />
      <RepoHeader
        name={name}
        summary={data}
        aside={
          <PullBox
            name={name}
            repo={data}
            lineClassName="-mt-2.5 basis-full text-right text-muted-foreground text-xs"
          />
        }
      />
      <Panel className="p-3">
        <ActionFilterOptions value={action} onValueChange={setAction} />
      </Panel>
      <ActivityList filters={{ q: "", repo: name, tag: "", action }} />
    </div>
  );
}
