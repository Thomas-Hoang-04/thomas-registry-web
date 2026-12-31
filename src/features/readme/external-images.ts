import { IMAGE_SITES } from "@/lib/image-sites";

const IMAGE_LINK = /!\[[^\]]*]\(([^)\s]+)|<img\b[^>]*?\ssrc=["']?([^"'\s>]+)/gi;
const SHOWN = [
  "/api/readme-images/",
  "data:",
  ...IMAGE_SITES.map((site) => `${site}/`),
];

export function externalImages(markdown: string) {
  return [...markdown.matchAll(IMAGE_LINK)].filter(
    ([, link, tag]) => !SHOWN.some((start) => (link ?? tag).startsWith(start)),
  ).length;
}
