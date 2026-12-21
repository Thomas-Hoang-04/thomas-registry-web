import { Select } from "@base-ui/react/select";
import { addDays, differenceInCalendarDays } from "date-fns";
import { ChevronDown } from "lucide-react";
import { useNow, useTranslations } from "next-intl";
import { type SubmitEvent, useId, useState } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogCancel } from "@/components/ui/dialog";
import { SelectList } from "@/components/ui/select-list";
import { ApiError } from "@/lib/api";
import type { CreatedToken, TokenScope } from "@/types/api";
import { createToken } from "./api";
import { ExpiryDateField } from "./expiry-date-field";
import { Field } from "./field";
import { usePasswordFirst } from "./use-password-first";

const NAME_MAX = 64;
const EXPIRY_DAYS = [30, 90, 365];
const DEFAULT_EXPIRY = "90";
const CUSTOM_EXPIRY = "custom";
const NO_EXPIRY = "none";
const SCOPES = [
  { scope: "read", label: "tokens.read", hint: "tokens.readHint" },
  { scope: "write", label: "tokens.write", hint: "tokens.writeHint" },
] as const;
const NAME_ERRORS = {
  token_name_invalid: "tokens.nameInvalid",
  token_name_taken: "tokens.nameTaken",
} as const;

function nameError(error: Error | null) {
  return error instanceof ApiError && error.code in NAME_ERRORS
    ? NAME_ERRORS[error.code as keyof typeof NAME_ERRORS]
    : undefined;
}

type NewTokenDialogProps = {
  onClose: () => void;
  onCreated: (created: CreatedToken) => void;
};

export function NewTokenDialog({ onClose, onCreated }: NewTokenDialogProps) {
  const t = useTranslations();
  const id = useId();
  const [name, setName] = useState("");
  const [scope, setScope] = useState<TokenScope>("write");
  const [expires, setExpires] = useState(DEFAULT_EXPIRY);
  const now = useNow();
  const [date, setDate] = useState(() => addDays(now, Number(DEFAULT_EXPIRY)));
  const { mutation, confirm } = usePasswordFirst(
    createToken,
    onCreated,
    t("tokens.confirmBody"),
    (error) => nameError(error) !== undefined,
  );
  const failed = nameError(mutation.error);
  const options = [
    ...EXPIRY_DAYS.map((days) => ({
      value: String(days),
      label: t("tokens.expires.days", { count: days }),
    })),
    { value: CUSTOM_EXPIRY, label: t("tokens.expires.custom") },
    { value: NO_EXPIRY, label: t("tokens.expires.none") },
  ];

  function submit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const days =
      expires === CUSTOM_EXPIRY
        ? Math.max(1, differenceInCalendarDays(date, new Date()))
        : Number(expires);
    mutation.mutate({
      name: name.trim(),
      scope,
      expiresInDays: expires === NO_EXPIRY ? null : days,
    });
  }

  return (
    <Dialog
      open
      onOpenChange={(open) => !open && onClose()}
      width={480}
      title={t("tokens.new")}
      footer={
        <>
          <DialogCancel />
          <Button
            type="submit"
            form={`${id}-form`}
            variant="primary"
            disabled={name.trim() === "" || mutation.isPending}
          >
            {t("tokens.create")}
          </Button>
        </>
      }
    >
      <form
        id={`${id}-form`}
        onSubmit={submit}
        className="flex flex-col gap-3.5"
      >
        <Field
          label={t("tokens.name.label")}
          placeholder={t("tokens.name.placeholder")}
          maxLength={NAME_MAX}
          autoComplete="off"
          value={name}
          onChange={(event) => {
            setName(event.target.value);
            mutation.reset();
          }}
          error={failed && t(failed)}
        />
        <fieldset className="m-0 flex flex-col gap-2 border-0 p-0">
          <legend className="mb-1.5 font-medium text-[13px]">
            {t("tokens.col.access")}
          </legend>
          {SCOPES.map((option) => (
            <label
              key={option.scope}
              className="flex cursor-pointer items-center gap-3 rounded-[12px] border border-border bg-row px-3.5 py-3"
            >
              <input
                type="radio"
                name={`${id}-scope`}
                checked={scope === option.scope}
                onChange={() => setScope(option.scope)}
                className="m-0 size-4 accent-primary"
              />
              <span>
                <span className="block font-semibold">{t(option.label)}</span>
                <span className="text-muted-foreground text-xs">
                  {t(option.hint)}
                </span>
              </span>
            </label>
          ))}
        </fieldset>
        <Select.Root
          items={options}
          value={expires}
          onValueChange={(next) => setExpires(next as string)}
        >
          <div className="flex flex-col gap-1.5">
            <Select.Label className="font-medium text-[13px]">
              {t("tokens.expires.label")}
            </Select.Label>
            <Select.Trigger className="flex h-9 w-full cursor-pointer items-center justify-between rounded-lg border border-border bg-surface pr-1.5 pl-2.5 text-foreground text-sm outline-none focus-visible:outline-3 focus-visible:outline-ring focus-visible:outline-offset-1">
              <Select.Value />
              <ChevronDown
                aria-hidden
                className="size-4 text-muted-foreground"
              />
            </Select.Trigger>
          </div>
          <SelectList options={options} />
        </Select.Root>
        {expires === CUSTOM_EXPIRY && (
          <ExpiryDateField today={now} value={date} onChange={setDate} />
        )}
        {expires === NO_EXPIRY && (
          <span className="text-warning-strong text-xs">
            {t("tokens.expires.noneWarn")}
          </span>
        )}
      </form>
      {confirm}
    </Dialog>
  );
}
