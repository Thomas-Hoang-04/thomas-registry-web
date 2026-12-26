import { isValidElement, type ReactNode } from "react";
import ReactMarkdown, {
  type Components,
  defaultUrlTransform,
} from "react-markdown";
import remarkGfm from "remark-gfm";
import { cn } from "@/lib/utils";

const TASK_LIST = "contains-task-list";
const TASK_ITEM = "task-list-item";
const PLUGINS = [remarkGfm];
const IMAGE_DATA = "data:image/";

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

const COMPONENTS: Components = {
  h1: ({ children }) => (
    <h2 id={slug(textOf(children))} className="mt-0 mb-2 font-bold text-xl">
      {children}
    </h2>
  ),
  h2: ({ children }) => (
    <h3 id={slug(textOf(children))} className="mt-5 mb-1.5 font-bold text-base">
      {children}
    </h3>
  ),
  h3: ({ children }) => (
    <h4 id={slug(textOf(children))} className="mt-4 mb-1.5 font-bold text-sm">
      {children}
    </h4>
  ),
  p: ({ children }) => <p className="mt-0 mb-2.5">{children}</p>,
  a: ({ href, children }) => (
    <a href={href} rel="noopener noreferrer nofollow" className="link">
      {children}
    </a>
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
  li: ({ className, children }) => (
    <li>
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
  pre: ({ children }) => (
    <pre
      tabIndex={0}
      className="mt-0 mb-2.5 overflow-x-auto rounded-lg bg-code-bg px-3.5 py-3 [&>code]:bg-transparent [&>code]:p-0 [&>code]:text-[12.5px]"
    >
      {children}
    </pre>
  ),
  blockquote: ({ children }) => (
    <blockquote className="mt-0 mb-2.5 border-border border-l-3 pl-3 text-muted-foreground">
      {children}
    </blockquote>
  ),
  table: ({ children }) => (
    <div tabIndex={0} className="mb-3 max-w-full overflow-x-auto">
      <table className="border-collapse text-[13px]">{children}</table>
    </div>
  ),
  th: ({ children }) => (
    <th className="border-b px-3 py-2 text-left font-medium text-muted-foreground">
      {children}
    </th>
  ),
  td: ({ children }) => (
    <td className="border-b px-3 py-2 text-left">{children}</td>
  ),
  img: ({ src, alt }) => (
    <img
      src={src || undefined}
      alt={alt}
      className="mt-2 mb-3 block max-w-full rounded-md"
    />
  ),
};

export function Markdown({ children }: { children: string }) {
  return (
    <div className="max-w-190 text-sm leading-[1.6]">
      <ReactMarkdown
        remarkPlugins={PLUGINS}
        components={COMPONENTS}
        urlTransform={safeUrl}
        skipHtml
      >
        {children}
      </ReactMarkdown>
    </div>
  );
}
