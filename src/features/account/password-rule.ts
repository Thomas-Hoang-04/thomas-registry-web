const PASSWORD_MIN = 12;
const PASSWORD_MAX = 72;
const PRINTABLE_ASCII = /^[\x20-\x7e]*$/;

export function breaksRule(password: string) {
  return !PRINTABLE_ASCII.test(password) || password.length > PASSWORD_MAX;
}

export function canChange(current: string, next: string, again: string) {
  return (
    current !== "" &&
    next.length >= PASSWORD_MIN &&
    !breaksRule(next) &&
    next === again
  );
}
