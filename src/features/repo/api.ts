import { api } from "@/lib/api";
import { isNotFound } from "@/lib/not-found";

export function removeTag(name: string, tag: string) {
  return api(`/api/tags/${name}?${new URLSearchParams({ tag })}`, {
    method: "DELETE",
  });
}

export function deleteImage(name: string, digest: string, tags: string[]) {
  const query = new URLSearchParams({ digest, expect: tags.join(",") });
  return api(`/api/images/${name}?${query}`, { method: "DELETE" });
}

export function isRepoGone(name: string) {
  return api(`/api/repos/${name}`).then(() => false, isNotFound);
}
