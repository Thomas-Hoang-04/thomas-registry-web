import { api } from "@/lib/api";
import type { ReadmeImage } from "@/types/api";

export function saveReadme(name: string, markdown: string | null) {
  const path = `/api/readme/${name}`;
  return markdown === null
    ? api(path, { method: "DELETE" })
    : api(path, { method: "PUT", body: { markdown } });
}

export function addReadmeImage(name: string, file: File) {
  return api<ReadmeImage>(`/api/readme-images/${name}`, {
    method: "POST",
    body: file,
  });
}
