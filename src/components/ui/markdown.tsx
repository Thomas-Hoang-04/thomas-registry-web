import type { Element, Root } from "hast";
import {
  Info,
  Lightbulb,
  MessageSquareWarning,
  OctagonAlert,
  TriangleAlert,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { isValidElement, type ReactNode } from "react";
import ReactMarkdown, {
  type Components,
  defaultUrlTransform,
  type Options,
} from "react-markdown";
import rehypeRaw from "rehype-raw";
import rehypeSanitize, { defaultSchema } from "rehype-sanitize";
import remarkGfm from "remark-gfm";
import { Diagram } from "@/components/ui/diagram";
import { cn } from "@/lib/utils";

const TASK_LIST = "contains-task-list";
const TASK_ITEM = "task-list-item";
const PLUGINS = [remarkGfm];
const IMAGE_DATA = "data:image/";
const HUB_IMAGE = "/api/readme-images/";
const MERMAID = "language-mermaid";
const ALERT = /^\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)]\s*/;
const ALERTS = {
  note: { icon: Info, line: "border-info-line", title: "text-info" },
  tip: { icon: Lightbulb, line: "border-success-line", title: "text-success" },
  important: {
    icon: MessageSquareWarning,
    line: "border-primary-line",
    title: "text-primary-text",
  },
  warning: {
    icon: TriangleAlert,
    line: "border-warning-line",
    title: "text-warning-strong",
  },
  caution: {
    icon: OctagonAlert,
    line: "border-destructive-line",
    title: "text-destructive-text",
  },
};

const SCHEMA = {
  ...defaultSchema,
  attributes: {
    ...defaultSchema.attributes,
    "*": defaultSchema.attributes?.["*"]?.filter((name) => name !== "name"),
  },
  clobber: [],
  protocols: { ...defaultSchema.protocols, src: ["https", "data"] },
  strip: ["script", "style"],
};

export function rehypeAlerts() {
  return ({ children }: Root) => {
    for (const quote of children) {
      if (quote.type !== "element" || quote.tagName !== "blockquote") continue;
      const first = quote.children.find((child) => child.type === "element");
      const text = first?.children[0];
      const kind = text?.type === "text" && ALERT.exec(text.value)?.[1];
      if (!kind) continue;
      text.value = text.value.replace(ALERT, "");
      quote.properties.dataAlert = kind.toLowerCase();
    }
  };
}

export const HTML_PLUGINS: Options["rehypePlugins"] = [
  rehypeRaw,
  [rehypeSanitize, SCHEMA],
  rehypeAlerts,
];

export function textOf(children: ReactNode): string {
  if (typeof children === "string" || typeof children === "number")
    return String(children);
  if (Array.isArray(children)) return children.map(textOf).join("");
  if (isValidElement<{ children?: ReactNode }>(children))
    return textOf(children.props.children);
  return "";
}

export function slug(text: string) {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\p{L}\p{N}\s-]/gu, "")
    .replace(/\s+/g, "-");
}

export function safeUrl(url: string, key: string) {
  return key === "src" && url.startsWith(IMAGE_DATA)
    ? url
    : defaultUrlTransform(url);
}

function mermaid(pre?: Element) {
  const code = pre?.children[0];
  if (code?.type !== "element") return undefined;
  const { className } = code.properties;
  const [text] = code.children;
  return Array.isArray(className) &&
    className.includes(MERMAID) &&
    text?.type === "text"
    ? text.value
    : undefined;
}

type QuoteProps = {
  "data-alert"?: keyof typeof ALERTS;
  children?: ReactNode;
};

function Quote({ "data-alert": kind, children }: QuoteProps) {
  const t = useTranslations("readme.alert");
  if (!kind)
    return (
      <blockquote className="mt-0 mb-2.5 border-border border-l-3 pl-3 text-muted-foreground">
        {children}
      </blockquote>
    );
  const { icon: Icon, line, title } = ALERTS[kind];
  return (
    <blockquote className={cn("mt-0 mb-2.5 border-l-3 pl-3", line)}>
      <p className={cn("mb-1 flex items-center gap-1.5 font-medium", title)}>
        <Icon aria-hidden className="size-4 shrink-0" />
        {t(kind)}
      </p>
      {children}
    </blockquote>
  );
}

const COMPONENTS: Components = {
  h1: ({ node, children, ...props }) => (
    <h2
      {...props}
      id={slug(textOf(children))}
      className="mt-0 mb-2 font-bold text-xl"
    >
      {children}
    </h2>
  ),
  h2: ({ node, children, ...props }) => (
    <h3
      {...props}
      id={slug(textOf(children))}
      className="mt-5 mb-1.5 font-bold text-base"
    >
      {children}
    </h3>
  ),
  h3: ({ node, children, ...props }) => (
    <h4
      {...props}
      id={slug(textOf(children))}
      className="mt-4 mb-1.5 font-bold text-sm"
    >
      {children}
    </h4>
  ),
  p: ({ node, ...props }) => <p {...props} className="mt-0 mb-2.5" />,
  a: ({ node, ...props }) => (
    <a {...props} rel="noopener noreferrer nofollow" className="link" />
  ),
  ul: ({ className, children }) => (
    <ul
      className={cn(
        "mt-0 mb-2.5 list-disc pl-5",
        className?.includes(TASK_LIST) && "list-none pl-1",
      )}
    >
      {children}
    </ul>
  ),
  ol: ({ children }) => (
    <ol className="mt-0 mb-2.5 list-decimal pl-5">{children}</ol>
  ),
  li: ({ node, className, children, ...props }) => (
    <li {...props}>
      {className?.includes(TASK_ITEM) ? (
        <label className="flex items-center gap-2">{children}</label>
      ) : (
        children
      )}
    </li>
  ),
  code: ({ children }) => (
    <code className="rounded-sm bg-code-bg px-1.5 py-0.5 font-code text-xs">
      {children}
    </code>
  ),
  pre: ({ node, children }) => {
    const code = mermaid(node);
    const block = (
      <pre
        tabIndex={0}
        className="mt-0 mb-2.5 overflow-x-auto rounded-lg bg-code-bg px-3.5 py-3 [&>code]:bg-transparent [&>code]:p-0 [&>code]:text-[12.5px]"
      >
        {children}
      </pre>
    );
    return code ? <Diagram code={code} source={block} /> : block;
  },
  blockquote: Quote,
  details: ({ node, ...props }) => (
    <details {...props} className="mt-0 mb-2.5" />
  ),
  summary: ({ children }) => (
    <summary className="mb-1.5 cursor-pointer font-medium">{children}</summary>
  ),
  kbd: ({ children }) => (
    <kbd className="rounded-sm border bg-code-bg px-1.5 py-0.5 font-code text-xs">
      {children}
    </kbd>
  ),
  table: ({ children }) => (
    <div tabIndex={0} className="mb-3 max-w-full overflow-x-auto">
      <table className="border-collapse text-[13px]">{children}</table>
    </div>
  ),
  th: ({ node, ...props }) => (
    <th
      {...props}
      className="border-b px-3 py-2 text-left font-medium text-muted-foreground"
    />
  ),
  td: ({ node, ...props }) => (
    <td {...props} className="border-b px-3 py-2 text-left" />
  ),
  img: ({ src, alt, width }) => (
    <img
      src={src || undefined}
      alt={alt}
      width={width}
      className={cn(
        "inline-block max-w-full align-middle",
        typeof src === "string" &&
          src.startsWith(HUB_IMAGE) &&
          "mt-2 mb-3 rounded-md",
      )}
    />
  ),
};

export function Markdown({ children }: { children: string }) {
  return (
    <div className="max-w-190 text-sm leading-[1.6]">
      <ReactMarkdown
        remarkPlugins={PLUGINS}
        rehypePlugins={HTML_PLUGINS}
        components={COMPONENTS}
        urlTransform={safeUrl}
      >
        {children}
      </ReactMarkdown>
    </div>
  );
}
