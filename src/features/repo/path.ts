const SECTION_MARK = "-";

export function splitRepoPath(path: string[]) {
  const mark = path.indexOf(SECTION_MARK);
  const end = mark === -1 ? path.length : mark;
  return { name: path.slice(0, end).join("/"), section: path.slice(end + 1) };
}
