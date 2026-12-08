import { useMutation } from "@tanstack/react-query";
import { useTranslations } from "next-intl";
import { type SubmitEvent, useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ApiError } from "@/lib/api";
import { errorKey } from "@/lib/errors";
import { changePassword } from "./api";
import { Field } from "./field";
import { breaksRule, canChange } from "./password-rule";

const FIELD_ERRORS = ["wrong_password", "password_invalid"];

function fieldError(error: Error | null) {
  return error instanceof ApiError && FIELD_ERRORS.includes(error.code)
    ? error.code
    : undefined;
}

export function PasswordCard() {
  const t = useTranslations();
  const [current, setCurrent] = useState("");
  const [next, setNext] = useState("");
  const [again, setAgain] = useState("");
  const change = useMutation({
    mutationFn: changePassword,
    onSuccess: () => {
      toast.success(t("password.changed"));
      setCurrent("");
      setNext("");
      setAgain("");
    },
    onError: (error) => {
      if (!fieldError(error)) toast.error(t(`error.${errorKey(error)}`));
    },
  });
  const failed = fieldError(change.error);

  function submit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    change.mutate({ currentPassword: current, newPassword: next });
  }

  return (
    <Card className="flex flex-col gap-3.5">
      <div>
        <h2 className="font-semibold text-base">{t("password.title")}</h2>
        <p className="m-0 text-muted-foreground text-xs">
          {t("password.hint")}
        </p>
      </div>
      <form onSubmit={submit} className="flex flex-col gap-3.5">
        <Field
          label={t("password.current")}
          type="password"
          autoComplete="current-password"
          value={current}
          onChange={(event) => {
            setCurrent(event.target.value);
            change.reset();
          }}
          error={failed === "wrong_password" ? t("password.wrong") : undefined}
        />
        <div className="grid grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-3.5">
          <Field
            label={t("password.new")}
            type="password"
            autoComplete="new-password"
            value={next}
            onChange={(event) => {
              setNext(event.target.value);
              change.reset();
            }}
            hint={t("password.rule")}
            invalid={breaksRule(next) || failed === "password_invalid"}
          />
          <Field
            label={t("password.confirm")}
            type="password"
            autoComplete="new-password"
            value={again}
            onChange={(event) => setAgain(event.target.value)}
            error={
              again !== "" && next !== again
                ? t("password.mismatch")
                : undefined
            }
          />
        </div>
        <div className="flex justify-end">
          <Button
            type="submit"
            variant="primary"
            disabled={!canChange(current, next, again) || change.isPending}
            className="disabled:opacity-45"
          >
            {t("password.title")}
          </Button>
        </div>
      </form>
    </Card>
  );
}
