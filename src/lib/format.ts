import { createFormatter, type Locale } from "next-intl";

export const TIME_ZONE = "Asia/Ho_Chi_Minh";
export const MASK = "••••••••";

const INTL_LOCALE = { en: "en-GB", vi: "vi" };
const MINUTE = 60_000;
const HOUR = 60 * MINUTE;
const DAY = 24 * HOUR;
const WEEK = 7 * DAY;
const FINISHED_RELATIVE = 3 * HOUR;
const SIZE_UNITS = ["kilobyte", "megabyte", "gigabyte", "terabyte"];
const NO_BREAK = "\u00a0";
const DATE = { day: "numeric", month: "short", year: "numeric" } as const;
const TIME = { hour: "2-digit", minute: "2-digit", hourCycle: "h23" } as const;
const SCHEDULE = { weekday: "short", day: "numeric", month: "short" } as const;
const CALENDAR_DAY = new Intl.DateTimeFormat("en-CA", { timeZone: TIME_ZONE });

type TimeWords = (
  key: "justNow" | "seconds" | "minutes",
  values?: { count: number },
) => string;

function dayNumber(date: Date) {
  return Date.parse(CALENDAR_DAY.format(date)) / DAY;
}

const SHORT_DIGEST = 7;

export function shortDigest(digest: string) {
  return digest.slice(digest.indexOf(":") + 1).slice(0, SHORT_DIGEST);
}

export function createFormat(locale: Locale, t: TimeWords, now: Date) {
  const intl = INTL_LOCALE[locale] as Locale;
  const format = createFormatter({ locale: intl, timeZone: TIME_ZONE, now });
  const days = new Intl.RelativeTimeFormat(intl, { numeric: "auto" });

  function daysBefore(date: Date) {
    return dayNumber(now) - dayNumber(date);
  }

  function daysAgo(date: Date) {
    return days.format(-daysBefore(date), "day").toLowerCase();
  }

  function relative(date: Date) {
    const age = now.getTime() - date.getTime();
    if (age < MINUTE) return t("justNow");
    if (age < DAY || age >= WEEK) return format.relativeTime(date);
    return daysAgo(date);
  }

  function until(date: Date) {
    return format.relativeTime(date);
  }

  function day(date: Date) {
    const local = Date.UTC(date.getFullYear(), date.getMonth(), date.getDate());
    return format.dateTime(local, { ...DATE, timeZone: "UTC" });
  }

  function dateTime(date: Date) {
    return format.dateTime(date, { ...DATE, ...TIME });
  }

  function clock(date: Date) {
    return daysBefore(date) === 0
      ? format.dateTime(date, TIME)
      : dateTime(date);
  }

  function date(value: Date) {
    return format.dateTime(value, DATE);
  }

  function added(value: Date) {
    return daysBefore(value) === 0 ? daysAgo(value) : date(value);
  }

  function finished(date: Date) {
    if (now.getTime() - date.getTime() < FINISHED_RELATIVE)
      return relative(date);
    if (daysBefore(date) > 1) return dateTime(date);
    return `${format.dateTime(date, TIME)} ${daysAgo(date)}`;
  }

  function schedule(date: Date) {
    return format.dateTime(date, { ...SCHEDULE, ...TIME });
  }

  function took(ms: number) {
    return ms < MINUTE
      ? t("seconds", { count: Math.round(ms / 1000) })
      : t("minutes", { count: Math.round(ms / MINUTE) });
  }

  function size(bytes: number) {
    let value = bytes / 1000;
    let unit = 0;
    while (Math.round(value) >= 1000 && unit < SIZE_UNITS.length - 1) {
      value /= 1000;
      unit++;
    }
    return format
      .number(value, {
        style: "unit",
        unit: SIZE_UNITS[unit],
        maximumFractionDigits: value < 10 ? 1 : 0,
      })
      .replace(" ", NO_BREAK);
  }

  return {
    relative,
    until,
    day,
    daysAgo,
    date,
    added,
    finished,
    dateTime,
    clock,
    schedule,
    took,
    size,
  };
}
