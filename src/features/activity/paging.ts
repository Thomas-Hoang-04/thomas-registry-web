export function pageStart(first: number, size: number, count: number) {
  const last = Math.max(Math.ceil(count / size) - 1, 0) * size;
  return Math.min(first - (first % size), last);
}
