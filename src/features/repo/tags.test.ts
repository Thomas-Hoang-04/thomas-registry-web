import { expect, test } from "vitest";
import { repo, signature } from "@/mocks/fixtures";
import {
  ALL,
  imageTags,
  NO_PUSHER,
  platformOptions,
  pusherOptions,
  tagRows,
  visibleTags,
  vulnBadges,
} from "./tags";

const TAGS = [signature, ...repo.tags];
const NONE = { q: "", platform: ALL, pusher: ALL };

function names(tags: { tag: string }[]) {
  return tags.map(({ tag }) => tag);
}

test("newest keeps the API's order, with artifacts last", () => {
  expect(names(visibleTags(TAGS, NONE, "newest"))).toEqual([
    "latest",
    "2.3.0",
    "dev-7f3c2a1",
    "2.2.1",
    "2.2.0",
    "2.1.4",
    "sha256-3f2a8c41.sig",
  ]);
});

test("tag sorts the image tags by name, with artifacts still last", () => {
  expect(names(visibleTags(TAGS, NONE, "tag"))).toEqual([
    "2.1.4",
    "2.2.0",
    "2.2.1",
    "2.3.0",
    "dev-7f3c2a1",
    "latest",
    "sha256-3f2a8c41.sig",
  ]);
});

test("the filter ignores case and the spaces around it", () => {
  expect(names(visibleTags(TAGS, { ...NONE, q: " 2.2 " }, "newest"))).toEqual([
    "2.2.1",
    "2.2.0",
  ]);
  expect(names(visibleTags(TAGS, { ...NONE, q: "LATEST" }, "newest"))).toEqual([
    "latest",
  ]);
});

test("pulls and size put the most first, with artifacts still last", () => {
  expect(names(visibleTags(TAGS, NONE, "pulls")).slice(0, 3)).toEqual([
    "latest",
    "2.2.1",
    "2.2.0",
  ]);
  expect(names(visibleTags(TAGS, NONE, "size")).at(0)).toBe("dev-7f3c2a1");
  expect(names(visibleTags(TAGS, NONE, "size")).at(-1)).toBe(
    "sha256-3f2a8c41.sig",
  );
});

test("a platform matches a tag when any of its platforms does", () => {
  expect(platformOptions(TAGS)).toEqual(["linux/amd64", "linux/arm64"]);
  expect(
    names(visibleTags(TAGS, { ...NONE, platform: "linux/arm64" }, "newest")),
  ).toEqual(["latest", "2.3.0", "dev-7f3c2a1", "2.2.1", "2.2.0"]);
});

test("pushed by picks one pusher, or the tags with none", () => {
  expect(pusherOptions(TAGS)).toEqual(["thomas", "minh"]);
  expect(
    names(visibleTags(TAGS, { ...NONE, pusher: "minh" }, "newest")),
  ).toEqual(["2.2.0"]);
  expect(visibleTags(TAGS, { ...NONE, pusher: NO_PUSHER }, "newest")).toEqual(
    [],
  );
});

test("an opened tag lists its platforms below it, only the filtered one when a platform is picked", () => {
  const rows = (platform: string) =>
    tagRows(repo.tags.slice(0, 2), new Set(["2.3.0"]), platform).map(
      ({ tag, platform }) => (platform ? platform.arch : tag.tag),
    );
  expect(rows(ALL)).toEqual(["latest", "2.3.0", "amd64", "arm64"]);
  expect(rows("linux/arm64")).toEqual(["latest", "2.3.0", "arm64"]);
});

test("security badges show counts first, then the check's status", () => {
  expect(vulnBadges({ status: "failed", critical: 1, high: 2 })).toEqual([
    { variant: "danger", key: "critical", count: 1 },
    { variant: "warning", key: "high", count: 2 },
  ]);
  expect(vulnBadges({ status: "failed", critical: 0, high: 0 })).toEqual([
    { variant: "danger", key: "failed", count: 0 },
  ]);
  expect(vulnBadges({ status: "none", critical: 0, high: 0 })).toEqual([
    { variant: "muted", key: "notChecked", count: 0 },
  ]);
  expect(vulnBadges({ status: "done", critical: 0, high: 0 })).toEqual([
    { variant: "success", key: "ok", count: 0 },
  ]);
});

test("an image's tags are every tag on its digest, newest first", () => {
  expect(imageTags(TAGS, repo.tags[0].digest)).toEqual(["latest", "2.3.0"]);
});
