import { Menu } from "@base-ui/react/menu";
import {
  Download,
  FileBraces,
  FileSpreadsheet,
  FileText,
  FileType,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import type { ImageDetail } from "@/types/api";
import { FORMATS } from "./report";
import { useReport } from "./use-report";

const MENU_GAP = 6;
const ICONS = {
  html: FileText,
  pdf: FileType,
  csv: FileSpreadsheet,
  json: FileBraces,
};

type ReportMenuProps = { name: string; tag: string; image: ImageDetail };

export function ReportMenu({ name, tag, image }: ReportMenuProps) {
  const t = useTranslations("image.report");
  const report = useReport(name, tag, image);

  return (
    <Menu.Root>
      <Menu.Trigger render={<Button aria-busy={report.isPending} />}>
        {report.isPending ? <Spinner /> : <Download />}
        {t("button")}
      </Menu.Trigger>
      <Menu.Portal>
        <Menu.Positioner side="bottom" align="end" sideOffset={MENU_GAP}>
          <Menu.Popup className="flex flex-col gap-0.5 rounded-[12px] border border-border bg-surface p-1 text-foreground shadow-[0_16px_32px_-16px_rgba(2,8,23,0.35)] outline-none">
            {FORMATS.map((format) => {
              const Icon = ICONS[format];
              return (
                <Menu.Item
                  key={format}
                  className="flex cursor-pointer items-center gap-2.5 rounded-md px-2.5 py-2 font-medium text-sm outline-none data-highlighted:bg-muted [&_svg]:size-4 [&_svg]:shrink-0"
                  onClick={() => report.mutate(format)}
                >
                  <Icon aria-hidden />
                  <span>
                    {t(`${format}.label`)}
                    <span className="block font-normal text-muted-foreground text-xs">
                      {t(`${format}.hint`)}
                    </span>
                  </span>
                </Menu.Item>
              );
            })}
          </Menu.Popup>
        </Menu.Positioner>
      </Menu.Portal>
    </Menu.Root>
  );
}
