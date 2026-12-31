import { useQuery } from "@tanstack/react-query";
import { useTranslations } from "next-intl";
import type { ReactNode } from "react";
import { useDark } from "@/components/layout/theme-provider";
import { drawDiagram } from "@/lib/draw-diagram";

type DiagramProps = {
  code: string;
  source: ReactNode;
};

export function Diagram({ code, source }: DiagramProps) {
  const t = useTranslations("readme");
  const dark = useDark();
  const { data, isPending } = useQuery({
    queryKey: ["diagram", code, dark],
    queryFn: () => drawDiagram(code, dark),
    retry: false,
    staleTime: Number.POSITIVE_INFINITY,
  });
  if (isPending)
    return <div aria-hidden className="mb-2.5 h-40 rounded-lg bg-muted" />;
  if (!data) return source;
  return (
    <div
      tabIndex={0}
      className="mb-3 overflow-x-auto rounded-lg border bg-background p-3"
    >
      <img {...data} alt={t("diagram")} className="max-w-[max(100%,30rem)]" />
    </div>
  );
}
