const IMAGE_LINK = /!\[[^\]]*]\(([^)\s]+)/g;
const SHOWN = ["/api/readme-images/", "data:"];

export function externalImages(markdown: string) {
  return [...markdown.matchAll(IMAGE_LINK)].filter(
    ([, url]) => !SHOWN.some((start) => url.startsWith(start)),
  ).length;
}
