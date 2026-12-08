import { expect, test } from "vitest";
import { repo, signature } from "@/mocks/fixtures";
import { imageTags, sameAs, visibleTags, vulnBadges } from "./tags";

const TAGS = [signature, ...repo.tags];

function names(tags: { tag: string }[]) {
  return tags.map(({ tag }) => tag);
}

test("newest keeps the API's order, with artifacts last", () => {
  expect(names(visibleTags(TAGS, "", "newest"))).toEqual([
    "latest",
    "2.3.0",
    "dev-7f3c2a1",
    "2.2.1",
    "2.2.0",
    "2.1.4",
    "sha256-3f2a8c41.sig",
  ]);
});

test("name sorts the image tags, with artifacts still last", () => {
  expect(names(visibleTags(TAGS, "", "name"))).toEqual([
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
  expect(names(visibleTags(TAGS, " 2.2 ", "newest"))).toEqual([
    "2.2.1",
    "2.2.0",
  ]);
  expect(names(visibleTags(TAGS, "LATEST", "newest"))).toEqual(["latest"]);
});

test("same as names another tag on the same digest", () => {
  const [latest, release, dev] = repo.tags;
  expect(sameAs(TAGS, latest)).toBe("2.3.0");
  expect(sameAs(TAGS, release)).toBe("latest");
  expect(sameAs(TAGS, dev)).toBeUndefined();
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
