import { jsPDF } from "jspdf";
import autoTable, { type RowInput } from "jspdf-autotable";
import type { IssueText, ReportText } from "./report-text";

const FONT = "Be Vietnam Pro";
const FONT_FILES = {
  normal: "BeVietnamPro-Regular.ttf",
  bold: "BeVietnamPro-Bold.ttf",
};
const MARGIN = 40;
const LEADING = 1.4;
const GAP = 28;
const INK = "#0f172a";
const MUTED = "#475569";
const RULE = "#cbd5e1";
const LINK = "#0e7490";
const LEVEL_INK = {
  critical: "#9f1239",
  high: "#92400e",
  medium: "#155e75",
  low: MUTED,
};
const TIGHT = { cellPadding: { top: 0, right: 5, bottom: 5, left: 5 } };
const UNDERLINE = { lineWidth: { bottom: 0.5 } };
const ROWS_PER_ISSUE = 3;
const WIDTHS = {
  0: { cellWidth: 100 },
  1: { cellWidth: 76 },
  3: { cellWidth: 88 },
  4: { cellWidth: 84 },
};
const NOT_IN_FONT =
  /[^\n\u0020-\u007e\u00a0-\u0107ĐđĨĩŨũƠơƯưŒœŠšŽž\u1ea0-\u1ef9–—‘’‚“”„†‡•…‰‹›₫€™≈≠≤≥]/gu;

export function printable(text: string) {
  return text
    .normalize("NFC")
    .replaceAll("\t", " ")
    .replaceAll("→", "->")
    .replaceAll(NOT_IN_FONT, "?");
}

function issueRows({
  severity,
  cells: [id, level, ...rest],
  title,
  description,
  facts,
}: IssueText): RowInput[] {
  const bold = { fontStyle: "bold" } as const;
  const wide = { colSpan: 5 };
  return [
    [
      { content: printable(id), styles: { ...bold, textColor: LINK } },
      {
        content: printable(level),
        styles: { ...bold, textColor: LEVEL_INK[severity] },
      },
      ...rest.map(printable),
    ],
    [{ ...wide, content: printable(title), styles: { ...bold, ...TIGHT } }],
    [
      {
        ...wide,
        content: printable([description, facts].filter(Boolean).join("\n")),
        styles: { ...TIGHT, ...UNDERLINE, textColor: MUTED },
      },
    ],
  ];
}

async function addFont(doc: jsPDF, style: keyof typeof FONT_FILES) {
  const name = FONT_FILES[style];
  const response = await fetch(`/fonts/${name}`);
  const bytes = new Uint8Array(await response.arrayBuffer());
  const binary = Array.from(bytes, (byte) => String.fromCharCode(byte));
  doc.addFileToVFS(name, binary.join(""));
  doc.addFont(name, FONT, style);
}

export async function reportPdf(text: ReportText) {
  const doc = new jsPDF({
    unit: "pt",
    format: "a4",
    compress: true,
    putOnlyUsedFonts: true,
  });
  await Promise.all([addFont(doc, "normal"), addFont(doc, "bold")]);
  let y = MARGIN;

  function line(content: string, size: number, color: string, bold = false) {
    doc.setFont(FONT, bold ? "bold" : "normal");
    doc.setFontSize(size).setTextColor(color);
    const lines = doc.splitTextToSize(
      printable(content),
      doc.internal.pageSize.getWidth() - 2 * MARGIN,
    );
    doc.text(lines, MARGIN, y + size);
    y += lines.length * size * LEADING;
  }

  function table(head: string[], body: RowInput[], issues?: IssueText[]) {
    autoTable(doc, {
      startY: y,
      margin: MARGIN,
      theme: "plain",
      rowPageBreak: "avoid",
      styles: { font: FONT, fontSize: 9, textColor: INK, lineColor: RULE },
      headStyles: { ...UNDERLINE, textColor: MUTED },
      columnStyles: issues && WIDTHS,
      head: [head.map(printable)],
      body,
      didDrawCell: ({ section, column, row, cell }) => {
        const url = issues?.[row.index / ROWS_PER_ISSUE]?.url;
        if (section === "body" && column.index === 0 && url)
          doc.link(cell.x, cell.y, cell.width, cell.height, { url });
      },
      didDrawPage: ({ cursor }) => {
        y = cursor?.y ?? y;
      },
    });
  }

  doc.setProperties({ title: `${text.kind} · ${text.image}` });
  line(text.kind, 10, LINK, true);
  line(text.image, 20, INK, true);
  line(text.made, 10, MUTED);
  y += GAP / 2;
  table(text.summary.head, text.summary.rows);
  y += GAP;
  for (const { label, digest, checked, clean, issues } of text.platforms) {
    if (y > doc.internal.pageSize.getHeight() - 4 * GAP) {
      doc.addPage();
      y = MARGIN;
    }
    line(label, 14, INK, true);
    line(checked, 10, MUTED);
    line(digest, 8, MUTED);
    y += GAP / 4;
    if (issues.length > 0) table(text.head, issues.flatMap(issueRows), issues);
    else if (clean) line(clean, 10, INK);
    y += GAP;
  }
  return doc.output("blob");
}
