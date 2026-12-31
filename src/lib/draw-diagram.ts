const FONT = "system-ui, sans-serif";
const WIDTH = /viewBox="\S+ \S+ (\S+) \S+"/;
const LABELS = { padding: 16, wrappingWidth: 200, minNodeWidth: 0 };
const NODE = ":is(.mermaid-flowchart,.mermaid-state,.mermaid-block) .node";
const ACCENTS = [1, 2, 3, 4, 5, 6, 7, 8];
const FILLS = ["cScale", "git"];
const INKS = ["cScaleLabel", "gitBranchLabel"];
const COLORS = {
  background: "--background",
  edgeLabelBackground: "--background",
  primaryColor: "--surface",
  primaryTextColor: "--foreground",
  primaryBorderColor: "--border",
  secondaryColor: "--muted",
  tertiaryColor: "--muted",
  clusterBkg: "--muted",
  clusterBorder: "--border",
  lineColor: "--muted-foreground",
  textColor: "--foreground",
  pieSectionTextColor: "--diagram-ink",
  pieStrokeColor: "--background",
};

function color(token: string) {
  return getComputedStyle(document.documentElement)
    .getPropertyValue(token)
    .trim();
}

function themeOf(accents: string[], ink: string) {
  const colors = Object.entries(COLORS).map(([name, token]) => [
    name,
    color(token),
  ]);
  const series = accents.flatMap((accent, index) => [
    [`pie${index + 1}`, accent],
    ...FILLS.map((name) => [`${name}${index}`, accent]),
    ...INKS.map((name) => [`${name}${index}`, ink]),
  ]);
  return Object.fromEntries([...colors, ...series]);
}

function nodeStyles(accents: string[], ink: string) {
  const plain = `[fill="${color(COLORS.primaryColor)}"]`;
  const fills = accents.map(
    (accent, index) =>
      `${NODE}:nth-child(${accents.length}n+${index + 1})>${plain}{fill:${accent}}`,
  );
  const text = `${NODE}:has(>${plain}) text{fill:${ink}}`;
  return `<style>${fills.join("")}${text}.edgeLabel>rect{stroke:none}</style>`;
}

export async function drawDiagram(code: string, darkMode: boolean) {
  const { default: mermaid } = await import("mermaid");
  const accents = ACCENTS.map((accent) => color(`--diagram-${accent}`));
  const ink = color("--diagram-ink");
  mermaid.initialize({
    startOnLoad: false,
    securityLevel: "strict",
    theme: "base",
    themeVariables: { ...themeOf(accents, ink), pieOpacity: "1", darkMode },
    fontFamily: FONT,
    flowchart: { ...LABELS, curve: "basis" },
    state: LABELS,
    output: { cssVariables: false },
  });
  const drawn = await mermaid.render("diagram", code);
  const svg = drawn.svg.replace("</svg>", `${nodeStyles(accents, ink)}</svg>`);
  return {
    src: `data:image/svg+xml,${encodeURIComponent(svg)}`,
    width: WIDTH.exec(svg)?.[1],
  };
}
