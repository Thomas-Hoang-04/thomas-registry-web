import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useLocale, useTranslations } from "next-intl";
import { toast } from "sonner";
import { useMe } from "@/features/auth/queries";
import { useFormat } from "@/hooks/use-format";
import { download } from "@/lib/download";
import { errorKey } from "@/lib/errors";
import type { ImageDetail } from "@/types/api";
import { scanQuery } from "../queries";
import { type Format, fileName, type Report } from "./report";
import { reportCsv } from "./report-csv";
import { reportHtml } from "./report-html";
import { reportText } from "./report-text";

const TYPES = {
  html: "text/html",
  csv: "text/csv",
  json: "application/json",
};

export function useReport(name: string, tag: string, image: ImageDetail) {
  const t = useTranslations();
  const locale = useLocale();
  const format = useFormat();
  const queryClient = useQueryClient();
  const { data: me } = useMe();

  async function read(): Promise<Report> {
    const platforms = image.platforms.map(
      async ({ os, arch, variant, digest }) => ({
        os,
        arch,
        variant,
        digest,
        ...(await queryClient.query(scanQuery(name, digest))),
      }),
    );
    return {
      image: `${name}:${tag}`,
      registry: me?.registryHost ?? "",
      digest: image.digest,
      madeAt: new Date().toISOString(),
      platforms: await Promise.all(platforms),
    };
  }

  const words = (report: Report) => reportText(report, { t, format });
  const texts = {
    html: (report: Report) => reportHtml(words(report), locale),
    csv: reportCsv,
    json: (report: Report) => JSON.stringify(report, null, 2),
  };

  return useMutation({
    mutationFn: async (kind: Format) => {
      const report = await read();
      const file =
        kind === "pdf"
          ? await (await import("./report-pdf")).reportPdf(words(report))
          : new Blob([texts[kind](report)], { type: TYPES[kind] });
      download(file, fileName(report, kind));
    },
    onError: (error) => toast.error(t(`error.${errorKey(error)}`)),
  });
}
