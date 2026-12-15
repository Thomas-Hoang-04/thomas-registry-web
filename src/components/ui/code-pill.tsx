import { type ComponentProps, Fragment } from "react";
import { DigestPill } from "@/components/ui/digest-pill";
import { cn } from "@/lib/utils";

const DIGEST = /^sha256:[0-9a-f]{64}$/i;
const WORD = /\S+/g;

export const PILL =
  "whitespace-nowrap rounded-sm bg-code-bg px-2 py-0.5 font-code text-muted-foreground text-xs";
export const PILL_WRAP =
  "relative isolate inline-block max-w-full whitespace-normal wrap-anywhere bg-transparent [anchor-scope:--words] before:absolute before:inset-0 before:right-[calc(anchor(right)-8px)] before:-z-1 before:rounded-sm before:bg-code-bg before:[position-anchor:--words]";

export function isDigest(value: unknown) {
  return typeof value === "string" && DIGEST.test(value);
}

export function CodePill({
  className,
  children,
  ...props
}: ComponentProps<"code">) {
  if (isDigest(children)) return <DigestPill digest={children as string} />;
  return (
    <code className={cn(PILL, className)} {...props}>
      {children}
    </code>
  );
}

export function CodeWords({ children }: { children: string }) {
  return (
    <span className="[anchor-name:--words]">
      {[...children.matchAll(WORD)].map(({ 0: word, index }) => (
        <Fragment key={index}>
          {index > 0 && " "}
          <span className="inline-block max-w-full break-all">{word}</span>
        </Fragment>
      ))}
    </span>
  );
}
