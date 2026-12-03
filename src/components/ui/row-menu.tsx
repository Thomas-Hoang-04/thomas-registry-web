import { Menu } from "@base-ui/react/menu";
import { Tag, Trash } from "lucide-react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";

const MENU_GAP = 8;
const item =
  "flex cursor-pointer items-center gap-2 whitespace-nowrap rounded-md px-2.5 py-1.5 font-medium text-[13px] outline-none data-highlighted:bg-muted [&_svg]:size-4 [&_svg]:shrink-0";

type RowMenuProps = {
  label: string;
  onRemoveTag?: () => void;
  onDeleteImage?: () => void;
};

export function RowMenu({ label, onRemoveTag, onDeleteImage }: RowMenuProps) {
  const t = useTranslations("repo");

  return (
    <Menu.Root orientation="horizontal">
      <Menu.Trigger
        render={
          <Button
            variant="ghost"
            size="icon"
            aria-label={label}
            className="text-destructive-text hover:text-destructive-text"
          />
        }
      >
        <Trash />
      </Menu.Trigger>
      <Menu.Portal>
        <Menu.Positioner side="left" align="center" sideOffset={MENU_GAP}>
          <Menu.Popup className="flex gap-0.5 rounded-[12px] border border-border bg-surface p-1 text-foreground shadow-[0_16px_32px_-16px_rgba(2,8,23,0.35)]">
            {onRemoveTag && (
              <Menu.Item className={item} onClick={onRemoveTag}>
                <Tag aria-hidden />
                {t("removeTag.label")}
              </Menu.Item>
            )}
            {onDeleteImage && (
              <Menu.Item
                className={`${item} text-destructive-text`}
                onClick={onDeleteImage}
              >
                <Trash aria-hidden />
                {t("deleteImage.label")}
              </Menu.Item>
            )}
          </Menu.Popup>
        </Menu.Positioner>
      </Menu.Portal>
    </Menu.Root>
  );
}
