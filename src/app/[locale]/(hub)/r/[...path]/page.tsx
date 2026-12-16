import { notFound } from "next/navigation";
import { ImagePage } from "@/features/image/image-page";
import { OverviewPage } from "@/features/readme/overview-page";
import { splitRepoPath } from "@/features/repo/path";
import { RepoPage } from "@/features/repo/repo-page";

const TAGS_SECTION = "tags";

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
  notFound();
}
