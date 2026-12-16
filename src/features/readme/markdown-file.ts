const MARKDOWN_NAME = /\.(md|markdown)$/i;

export function isMarkdown(file: File) {
  return MARKDOWN_NAME.test(file.name);
}
