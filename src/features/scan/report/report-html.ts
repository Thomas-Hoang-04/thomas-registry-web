import type { Locale } from "next-intl";
import type { IssueText, ReportText } from "./report-text";

const STYLE = `
body{margin:0 auto;max-width:784px;padding:48px;color:#0f172a;font:14px/1.5 system-ui,-apple-system,"Segoe UI",sans-serif}
h1{margin:4px 0;font-size:28px;line-height:1.3;overflow-wrap:anywhere}
h2{margin:32px 0 4px;font-size:18px}
p{margin:0}
a{color:#0e7490}
table{width:100%;margin-top:12px;border-collapse:collapse}
.issues{table-layout:fixed}
.issues th:nth-child(2){width:15%}
.issues th:nth-child(3){width:32%}
th{padding:8px 10px;border-bottom:1px solid #94a3b8;color:#475569;font-size:12px;text-align:left}
td{padding:8px 10px;border-bottom:1px solid #e2e8f0;vertical-align:top;overflow-wrap:anywhere}
.issues tbody{break-inside:avoid}
.issues tr:first-child td{padding-bottom:2px;border:0}
.issues tr:last-child td{padding-top:2px}
.kind{color:#0e7490;font-weight:600}
.muted,.facts{color:#475569}
.facts{font-size:12px}
.text{white-space:pre-line}
code{font:13px ui-monospace,Menlo,Consolas,monospace}
.level{padding:2px 9px;border-radius:999px;font-size:12px;font-weight:600;print-color-adjust:exact}
.critical{background:#ffe4e6;color:#9f1239}
.high{background:#fef3c7;color:#92400e}
.medium{background:#cffafe;color:#155e75}
.low{background:#f1f5f9;color:#475569}
@media print{body{max-width:none;padding:0}}
`;
const ENTITIES: Record<string, string> = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;",
};

function safe(text: string) {
  return text.replaceAll(/[&<>"']/g, (char) => ENTITIES[char]);
}

function cells(tag: "th" | "td", texts: string[]) {
  return texts.map((text) => `<${tag}>${safe(text)}</${tag}>`).join("");
}

function issueRows({
  severity,
  url,
  cells: [id, level, ...rest],
  title,
  description,
  facts,
}: IssueText) {
  const code = `<code>${safe(id)}</code>`;
  const link = url
    ? `<a href="${safe(url)}" rel="noreferrer">${code}</a>`
    : code;
  return `<tbody><tr><td>${link}</td><td><span class="level ${severity}">${safe(level)}</span></td>${rest
    .map((text) => `<td><code>${safe(text)}</code></td>`)
    .join("")}</tr>
<tr><td colspan="5"><strong>${safe(title)}</strong><p class="text">${safe(description)}</p><p class="facts">${safe(facts)}</p></td></tr></tbody>`;
}

export function reportHtml(text: ReportText, locale: Locale) {
  const { kind, image, made, summary, head, platforms } = text;
  const sections = platforms.map(
    ({ label, digest, checked, clean, issues }) => `<h2>${safe(label)}</h2>
<p class="muted">${safe(checked)}</p><p class="muted"><code>${safe(digest)}</code></p>
${
  issues.length > 0
    ? `<table class="issues"><thead><tr>${cells("th", head)}</tr></thead>${issues.map(issueRows).join("\n")}</table>`
    : `<p>${safe(clean ?? "")}</p>`
}`,
  );
  return `<!doctype html>
<html lang="${locale}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width">
<title>${safe(`${kind} · ${image}`)}</title>
<style>${STYLE}</style>
</head>
<body>
<p class="kind">${safe(kind)}</p>
<h1>${safe(image)}</h1>
<p class="muted">${safe(made)}</p>
<table><thead><tr>${cells("th", summary.head)}</tr></thead><tbody>${summary.rows
    .map((row) => `<tr>${cells("td", row)}</tr>`)
    .join("")}</tbody></table>
${sections.join("\n")}
</body>
</html>
`;
}
