import { Select } from "@base-ui/react/select";
import { ChevronDown } from "lucide-react";
import { useTranslations } from "next-intl";
import { SelectList } from "@/components/ui/select-list";

type RepoSelectProps = {
  names: string[];
  value: string;
  onChange: (name: string) => void;
};

export function RepoSelect({ names, value, onChange }: RepoSelectProps) {
  const t = useTranslations("cleanup");
  const options = names.map((name) => ({ value: name, label: name }));

  return (
    <Select.Root
      items={options}
      value={value}
      onValueChange={(next) => {
        if (next) onChange(next);
      }}
    >
      <div className="flex flex-col gap-1.5">
        <Select.Label className="font-medium text-sm">
          {t("col.repo")}
        </Select.Label>
        <Select.Trigger className="flex h-9 w-full cursor-pointer items-center justify-between rounded-lg border border-border bg-surface pr-1.5 pl-2.5 font-medium text-foreground text-sm outline-none focus-visible:outline-3 focus-visible:outline-ring focus-visible:outline-offset-1">
          <Select.Value className="truncate" />
          <ChevronDown
            aria-hidden
            className="size-4 shrink-0 text-muted-foreground"
          />
        </Select.Trigger>
      </div>
      <SelectList options={options} />
    </Select.Root>
  );
}
