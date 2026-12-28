"use client";

import { notFound } from "next/navigation";
import { useState } from "react";
import { StaleAlert } from "@/components/layout/stale-alert";
import { useMe } from "@/features/auth/queries";
import { useOpenChecks, useRequestCheck } from "@/features/scan/queries";
import { usePages } from "@/hooks/use-pages";
import { isNotFound } from "@/lib/not-found";
import { DeleteImageDialog } from "./delete-image-dialog";
import { PullBox } from "./pull-box";
import { useRepo } from "./queries";
import { RemoveTagDialog } from "./remove-tag-dialog";
import { RepoHeader } from "./repo-header";
import {
  ALL,
  checkDigests,
  imageTags,
  type TagFilters,
  type TagRowItem,
  type TagSort,
  tagRows,
  visibleTags,
} from "./tags";
import { TagsTable } from "./tags-table";
import { TagsToolbar } from "./tags-toolbar";

type Open =
  | { kind: "remove"; tag: string }
  | { kind: "delete"; digest: string; tags: string[] };

export function RepoPage({ name }: { name: string }) {
  const { data, error } = useRepo(name);
  const { data: me } = useMe();
  const [filters, setFilters] = useState<TagFilters>({
    q: "",
    platform: ALL,
    pusher: ALL,
  });
  const [sort, setSort] = useState<TagSort>("newest");
  const [opened, setOpened] = useState(new Set<string>());
  const [open, setOpen] = useState<Open | null>(null);
  const close = () => setOpen(null);
  const check = useRequestCheck(name);
  const checking = useOpenChecks(
    name,
    data?.tags.flatMap((tag) => checkDigests({ tag })) ?? [],
  );

  const { rows: tags, pager } = usePages(
    visibleTags(data?.tags ?? [], filters, sort),
    { resetKey: JSON.stringify([filters, sort]) },
  );

  if (isNotFound(error)) notFound();

  function toggle(tag: string) {
    setOpened((prev) =>
      prev.has(tag)
        ? new Set([...prev].filter((other) => other !== tag))
        : new Set([...prev, tag]),
    );
  }

  function askCheck(row: TagRowItem) {
    check.mutate({
      target: row.platform
        ? { digest: row.platform.digest }
        : { tag: row.tag.tag },
      digests: checkDigests(row),
    });
  }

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
      {data && me && (
        <>
          <TagsToolbar
            tags={data.tags}
            filters={filters}
            onFiltersChange={setFilters}
            sort={sort}
            onSortChange={setSort}
          />
          <TagsTable
            name={name}
            host={me.registryHost}
            rows={tagRows(tags, opened, filters.platform)}
            opened={opened}
            onToggle={toggle}
            checking={checking}
            onCheck={askCheck}
            onRemoveTag={({ tag }) => setOpen({ kind: "remove", tag })}
            onDeleteImage={({ digest }) =>
              setOpen({
                kind: "delete",
                digest,
                tags: imageTags(data.tags, digest),
              })
            }
          />
          {pager}
        </>
      )}
      {open?.kind === "remove" && (
        <RemoveTagDialog name={name} tag={open.tag} onClose={close} />
      )}
      {open?.kind === "delete" && (
        <DeleteImageDialog
          name={name}
          digest={open.digest}
          tags={open.tags}
          onClose={close}
        />
      )}
    </div>
  );
}
