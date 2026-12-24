import { notFound } from "next/navigation";
import { RepoActivityPage } from "@/features/activity/repo-activity-page";
import { RepoCleanupPage } from "@/features/cleanup/repo-cleanup-page";
import { ImageByDigest } from "@/features/image/image-by-digest";
import { ImagePage } from "@/features/image/image-page";
import { OverviewPage } from "@/features/readme/overview-page";
import { splitRepoPath } from "@/features/repo/path";
import { RepoPage } from "@/features/repo/repo-page";

const TAGS_SECTION = "tags";
const IMAGES_SECTION = "images";
const ACTIVITY_SECTION = "activity";
const CLEANUP_SECTION = "cleanup";

export default async function Repository({
  params,
}: PageProps<"/[locale]/r/[...path]">) {
  const { name, section } = splitRepoPath((await params).path);
  const [kind, ref, ...rest] = section;
  if (!name) notFound();
  if (!kind) return <OverviewPage name={name} />;
  if (kind === TAGS_SECTION && !ref) return <RepoPage name={name} />;
  if (kind === TAGS_SECTION && rest.length === 0)
    return <ImagePage name={name} tag={ref} />;
  if (kind === IMAGES_SECTION && ref && rest.length === 0)
    return <ImageByDigest name={name} digest={decodeURIComponent(ref)} />;
  if (kind === ACTIVITY_SECTION && !ref)
    return <RepoActivityPage name={name} />;
  if (kind === CLEANUP_SECTION && !ref) return <RepoCleanupPage name={name} />;
  notFound();
}
