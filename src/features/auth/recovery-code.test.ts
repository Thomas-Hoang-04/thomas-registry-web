import { expect, test } from "vitest";
import { groupCode } from "./recovery-code";

test("the fifth character brings the hyphen, and Backspace takes both", () => {
  expect(groupCode("7k2m", 4, false)).toEqual({ value: "7k2m", caret: 4 });
  expect(groupCode("7k2mq", 5, false)).toEqual({ value: "7k2mq-", caret: 6 });
  expect(groupCode("7k2mq", 5, true)).toEqual({ value: "7k2m", caret: 4 });
  expect(groupCode("7k2mq-", 6, true)).toEqual({ value: "7k2mq-", caret: 6 });
});

test("a code reads the same typed or pasted, with a hyphen, a space or neither", () => {
  const whole = { value: "7k2mq-9xw4p", caret: 11 };
  expect(groupCode("7k2mq-9xw4p", 11, false)).toEqual(whole);
  expect(groupCode("7k2mq9xw4p", 10, false)).toEqual(whole);
  expect(groupCode(" 7k2mq 9xw4p ", 13, false)).toEqual(whole);
  expect(groupCode("7k2mq-9xw4pz", 12, false)).toEqual(whole);
  expect(groupCode("7k2mq--", 7, false)).toEqual({
    value: "7k2mq-",
    caret: 6,
  });
});

test("an edit in the middle regroups and keeps the caret in place", () => {
  expect(groupCode("7xk2mq-9w4p", 2, false)).toEqual({
    value: "7xk2m-q9w4p",
    caret: 2,
  });
  expect(groupCode("7k2mq9xw4p", 5, true)).toEqual({
    value: "7k2m9-xw4p",
    caret: 4,
  });
});
