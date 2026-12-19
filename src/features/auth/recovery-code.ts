import type { InputEvent } from "react";

const HALF = 5;
const NOT_CODE = /[^a-z0-9]/gi;

export function groupCode(typed: string, caret: number, backspace: boolean) {
  const erased = backspace && caret === HALF && !typed.includes("-");
  const before = typed
    .slice(0, erased ? HALF - 1 : caret)
    .replace(NOT_CODE, "")
    .slice(0, 2 * HALF);
  const after = typed.slice(caret).replace(NOT_CODE, "");
  const code = (before + after).slice(0, 2 * HALF);
  return {
    value:
      code.length < HALF ? code : `${code.slice(0, HALF)}-${code.slice(HALF)}`,
    caret: before.length < HALF ? before.length : before.length + 1,
  };
}

export function groupInput({
  currentTarget: input,
  nativeEvent,
}: InputEvent<HTMLInputElement>) {
  const { value, caret } = groupCode(
    input.value,
    input.selectionStart ?? input.value.length,
    nativeEvent.inputType === "deleteContentBackward",
  );
  input.value = value;
  input.setSelectionRange(caret, caret);
}
