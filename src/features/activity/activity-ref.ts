import { shortDigest } from "@/lib/format";
import type { ActivityRow } from "@/types/api";

export function activityRef(
  { repo, tag, digest, tagExists }: ActivityRow,
  inRepo: boolean,
) {
  const id = tag ?? shortDigest(digest ?? "");
  const page = tag ? `tags/${tag}` : `images/${digest}`;
  return {
    text: inRepo ? id : `${repo}${tag ? ":" : "@"}${id}`,
    href: tagExists ? `/r/${repo}/-/${page}` : null,
  };
}
