import { createTranslator } from "next-intl";
import { expect, test } from "vitest";
import en from "@/messages/en.json";
import vi from "@/messages/vi.json";
import { FIXTURE_NOW } from "@/mocks/fixtures";
import { createFormat, shortDigest } from "./format";

const DIGEST =
  "sha256:3f2a9c1e5b7d4f608192a3b4c5d6e7f8091a2b3c4d5e6f708192a3b4c5d69c1e";

const unbroken = (size: string) => size.replace(" ", "\u00a0");

function at(time: string) {
  return new Date(`${time}+07:00`);
}

function strings(locale: "en" | "vi", messages: typeof en) {
  const t = createTranslator({ locale, messages, namespace: "time" });
  const format = createFormat(locale, t, FIXTURE_NOW);
  return {
    relative: [
      "2026-10-26T16:29:30",
      "2026-10-26T13:30:00",
      "2026-10-25T17:00:00",
      "2026-10-25T15:12:00",
      "2026-10-24T23:00:00",
      "2026-10-19T09:00:00",
      "2026-08-20T09:00:00",
    ].map((time) => format.relative(at(time))),
    until: [
      "2026-10-29T16:30:00",
      "2026-11-30T16:30:00",
      "2026-12-25T16:30:00",
    ].map((time) => format.until(at(time))),
    daysAgo: [
      "2026-10-26T01:00:00",
      "2026-10-25T23:00:00",
      "2026-10-24T23:00:00",
    ].map((time) => format.daysAgo(at(time))),
    added: ["2026-10-26T01:00:00", "2026-10-12T09:00:00"].map((time) =>
      format.added(at(time)),
    ),
    date: format.date(at("2026-10-26T01:00:00")),
    finished: [
      "2026-10-26T14:30:00",
      "2026-10-26T04:12:00",
      "2026-10-25T23:40:00",
      "2026-10-24T04:07:00",
    ].map((time) => format.finished(at(time))),
    day: format.day(new Date(2027, 0, 24)),
    dateTime: format.dateTime(at("2026-10-25T15:12:00")),
    clock: ["2026-10-26T03:00:00", "2026-10-25T15:12:00"].map((time) =>
      format.clock(at(time)),
    ),
    schedule: format.schedule(at("2026-10-04T03:00:00")),
    took: [48_000, 600_000].map(format.took),
    size: [300, 3_408_729, 48_300_000, 999_600_000, 48_300_000_000].map(
      format.size,
    ),
  };
}

test("English, in the forms the screens draw", () => {
  expect(strings("en", en)).toEqual({
    relative: [
      "just now",
      "3 hours ago",
      "23 hours ago",
      "yesterday",
      "2 days ago",
      "1 week ago",
      "2 months ago",
    ],
    until: ["in 3 days", "in 1 month", "in 2 months"],
    daysAgo: ["today", "yesterday", "2 days ago"],
    added: ["today", "12 Oct 2026"],
    date: "26 Oct 2026",
    finished: [
      "2 hours ago",
      "04:12 today",
      "23:40 yesterday",
      "24 Oct 2026, 04:07",
    ],
    day: "24 Jan 2027",
    dateTime: "25 Oct 2026, 15:12",
    clock: ["03:00", "25 Oct 2026, 15:12"],
    schedule: "Sun 4 Oct, 03:00",
    took: ["48 s", "10 min"],
    size: ["0.3 kB", "3.4 MB", "48 MB", "1 GB", "48 GB"].map(unbroken),
  });
});

test("Vietnamese, with the same options", () => {
  expect(strings("vi", vi)).toEqual({
    relative: [
      "vừa xong",
      "3 giờ trước",
      "23 giờ trước",
      "hôm qua",
      "hôm kia",
      "1 tuần trước",
      "2 tháng trước",
    ],
    until: ["sau 3 ngày nữa", "sau 1 tháng nữa", "sau 2 tháng nữa"],
    daysAgo: ["hôm nay", "hôm qua", "hôm kia"],
    added: ["hôm nay", "12 thg 10, 2026"],
    date: "26 thg 10, 2026",
    finished: [
      "2 giờ trước",
      "04:12 hôm nay",
      "23:40 hôm qua",
      "04:07 24 thg 10, 2026",
    ],
    day: "24 thg 1, 2027",
    dateTime: "15:12 25 thg 10, 2026",
    clock: ["03:00", "15:12 25 thg 10, 2026"],
    schedule: "03:00 CN, 4 thg 10",
    took: ["48 giây", "10 phút"],
    size: ["0,3 kB", "3,4 MB", "48 MB", "1 GB", "48 GB"].map(unbroken),
  });
});

test("an ID keeps its first and last four characters", () => {
  expect(shortDigest(DIGEST)).toBe("3f2a9c1");
});
