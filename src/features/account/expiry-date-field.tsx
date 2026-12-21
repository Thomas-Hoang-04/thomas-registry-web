import { addDays } from "date-fns";
import { CalendarDays } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useId, useState } from "react";
import { enGB, vi } from "react-day-picker/locale";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { useFormat } from "@/hooks/use-format";

const MAX_DAYS = 365;
const CALENDAR_GAP = 6;
const CALENDAR_LOCALES = { en: enGB, vi };

type ExpiryDateFieldProps = {
  today: Date;
  value: Date;
  onChange: (date: Date) => void;
};

export function ExpiryDateField({
  today,
  value,
  onChange,
}: ExpiryDateFieldProps) {
  const t = useTranslations();
  const format = useFormat();
  const locale = useLocale();
  const id = useId();
  const [open, setOpen] = useState(false);
  const first = addDays(today, 1);
  const last = addDays(today, MAX_DAYS);

  return (
    <div className="flex flex-col gap-1.5">
      <span id={id} className="font-medium text-[13px]">
        {t("tokens.expires.date")}
      </span>
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger
          id={`${id}-date`}
          aria-labelledby={`${id} ${id}-date`}
          className="flex h-9 w-full cursor-pointer items-center justify-between rounded-lg border border-border bg-surface px-2.5 text-foreground text-sm outline-none focus-visible:outline-3 focus-visible:outline-ring focus-visible:outline-offset-1"
        >
          {format.day(value)}
          <CalendarDays aria-hidden className="size-4 text-muted-foreground" />
        </PopoverTrigger>
        <PopoverContent align="start" sideOffset={CALENDAR_GAP}>
          <Calendar
            mode="single"
            required
            selected={value}
            onSelect={(date) => {
              onChange(date);
              setOpen(false);
            }}
            defaultMonth={value}
            startMonth={first}
            endMonth={last}
            disabled={{ before: first, after: last }}
            locale={CALENDAR_LOCALES[locale]}
            autoFocus
          />
        </PopoverContent>
      </Popover>
      <span className="text-muted-foreground text-xs">
        {t("tokens.expires.dateHint")}
      </span>
    </div>
  );
}
