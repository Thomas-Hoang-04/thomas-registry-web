import { notFound } from "next/navigation";
import { splitRepoPath } from "@/features/repo/path";
import { RepoPage } from "@/features/repo/repo-page";

export default async function Repository({
  params,
}: PageProps<"/[locale]/r/[...path]">) {
  const { name, section } = splitRepoPath((await params).path);
  if (!name || section.length > 0) notFound();
  return <RepoPage name={name} />;
}
