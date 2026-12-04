"use client";

import { Menu } from "@base-ui/react/menu";
import { Check, Monitor, Moon, Sun } from "lucide-react";
import { useTranslations } from "next-intl";
import { useTheme } from "next-themes";
import { useSyncExternalStore } from "react";
import { Button } from "@/components/ui/button";

const MENU_GAP = 6;
const ICONS = { light: Sun, dark: Moon, system: Monitor };

type Choice = keyof typeof ICONS;

const subscribe = () => () => {};

export function ThemeMenu({ className }: { className?: string }) {
  const t = useTranslations("theme");
  const { theme, setTheme } = useTheme();
  const choice = useSyncExternalStore(
    subscribe,
    () => (theme ?? "system") as Choice,
    () => "system" as Choice,
  );
  const Icon = ICONS[choice];

  return (
    <Menu.Root>
      <Menu.Trigger
        render={
          <Button
            variant="ghost"
            size="icon"
            aria-label={t("label")}
            className={className}
          />
        }
      >
        <Icon />
      </Menu.Trigger>
      <Menu.Portal>
        <Menu.Positioner side="bottom" align="end" sideOffset={MENU_GAP}>
          <Menu.Popup className="flex min-w-44 flex-col gap-0.5 rounded-[12px] border border-border bg-surface p-1 text-foreground shadow-[0_16px_32px_-16px_rgba(2,8,23,0.35)] outline-none">
            <Menu.RadioGroup value={choice} onValueChange={setTheme}>
              {(Object.keys(ICONS) as Choice[]).map((value) => {
                const ChoiceIcon = ICONS[value];
                return (
                  <Menu.RadioItem
                    key={value}
                    value={value}
                    closeOnClick
                    className="flex cursor-pointer items-center gap-2.5 rounded-md px-2.5 py-2 font-medium text-sm outline-none data-checked:bg-primary-soft data-highlighted:not-data-checked:bg-muted [&_svg]:size-4 [&_svg]:shrink-0"
                  >
                    <ChoiceIcon aria-hidden />
                    {t(value)}
                    <Menu.RadioItemIndicator className="ml-auto inline-flex text-primary-text">
                      <Check aria-hidden />
                    </Menu.RadioItemIndicator>
                  </Menu.RadioItem>
                );
              })}
            </Menu.RadioGroup>
          </Menu.Popup>
        </Menu.Positioner>
      </Menu.Portal>
    </Menu.Root>
  );
}
