import { api } from "@/lib/api";

export function removeTag(name: string, tag: string) {
  return api(`/api/tags/${name}?${new URLSearchParams({ tag })}`, {
    method: "DELETE",
  });
}

export function deleteImage(name: string, digest: string, tags: string[]) {
  const query = new URLSearchParams({ digest, expect: tags.join(",") });
  return api(`/api/images/${name}?${query}`, { method: "DELETE" });
}
