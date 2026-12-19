import { useMutation } from "@tanstack/react-query";
import { FingerprintPattern, KeyRound, Smartphone } from "lucide-react";
import { useTranslations } from "next-intl";
import { type SubmitEvent, useEffect, useId, useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { useRouter } from "@/i18n/navigation";
import { errorKey } from "@/lib/errors";
import { cn } from "@/lib/utils";
import type { MfaMethod } from "@/types/api";
import { codeStep, passkeyStep } from "./api";
import type { Notice } from "./login-form";
import { OrDivider } from "./or-divider";
import { groupInput } from "./recovery-code";
import { type AlertKind, SignInAlert } from "./sign-in-alert";
import { twoStepAlert, wrongCode } from "./two-step-alert";

const PENDING_MS = 5 * 60_000;

const SWITCH = {
  totp: { text: "auth.mfa.useCode", icon: Smartphone },
  passkey: { text: "auth.mfa.usePasskey", icon: FingerprintPattern },
  recovery: { text: "auth.mfa.useRecovery", icon: KeyRound },
} as const;

const FIELDS = {
  totp: {
    title: "auth.mfa.codeTitle",
    label: "auth.mfa.code",
    placeholder: "auth.mfa.codePlaceholder",
    input: {
      inputMode: "numeric",
      autoComplete: "one-time-code",
      maxLength: 6,
      className: "h-12 text-[22px] tracking-[0.3em]",
    },
  },
  recovery: {
    title: "auth.mfa.recoveryTitle",
    label: "auth.mfa.recoveryCode",
    placeholder: "auth.mfa.recoveryPlaceholder",
    input: {
      autoComplete: "off",
      onInput: groupInput,
      className: "h-11 text-[18px] tracking-[0.12em]",
    },
  },
} as const;

const field =
  "w-full min-w-0 rounded-lg border border-input bg-surface px-3 text-center font-code text-foreground outline-none focus-visible:outline-3 focus-visible:outline-ring focus-visible:outline-offset-1";

type TwoStepFormProps = {
  methods: MfaMethod[];
  onLeave: (notice: Notice) => void;
};

export function TwoStepForm({ methods, onLeave }: TwoStepFormProps) {
  const t = useTranslations();
  const router = useRouter();
  const id = useId();
  const [method, setMethod] = useState(methods[0]);
  const [wrong, setWrong] = useState(0);
  const [failure, setFailure] = useState<AlertKind>();
  const verify = useMutation({
    mutationFn: (code: string) =>
      method === "passkey" ? passkeyStep() : codeStep(method, code),
    meta: { pendingSignIn: true },
    gcTime: 0,
  });

  useEffect(() => {
    const timer = setTimeout(() => onLeave("expired"), PENDING_MS);
    return () => clearTimeout(timer);
  }, [onLeave]);

  function failed(error: Error) {
    const count = wrongCode(error) ? wrong + 1 : wrong;
    const alert = twoStepAlert(error, method, count);
    if (alert === "expired") return onLeave("expired");
    setWrong(count);
    setFailure(alert);
    if (!alert) toast.error(t(`error.${errorKey(error)}`));
  }

  function start(code: string) {
    setFailure(undefined);
    verify.mutate(code, {
      onSuccess: () => router.replace("/"),
      onError: failed,
    });
  }

  function submit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    start(String(new FormData(event.currentTarget).get("code")));
  }

  function switchTo(next: MfaMethod) {
    setFailure(undefined);
    setMethod(next);
  }

  const others = methods.filter((other) => other !== method);

  return (
    <>
      <SignInAlert kind={failure} />
      {method === "passkey" ? (
        <div className="flex flex-col gap-4">
          <p className="m-0 text-center">{t("auth.mfa.passkeyTitle")}</p>
          <Button
            variant="primary"
            disabled={verify.isPending}
            onClick={() => start("")}
            className="h-10 w-full px-4"
          >
            <FingerprintPattern aria-hidden />
            {t("auth.mfa.passkeyButton")}
          </Button>
        </div>
      ) : (
        <form key={method} onSubmit={submit} className="flex flex-col gap-4">
          <p className="m-0 text-center">{t(FIELDS[method].title)}</p>
          <label htmlFor={id} className="sr-only">
            {t(FIELDS[method].label)}
          </label>
          <input
            id={id}
            name="code"
            placeholder={t(FIELDS[method].placeholder)}
            {...FIELDS[method].input}
            className={cn(field, FIELDS[method].input.className)}
          />
          <Button
            type="submit"
            variant="primary"
            disabled={verify.isPending}
            className="h-10 w-full px-4"
          >
            {t("auth.mfa.verify")}
          </Button>
        </form>
      )}
      {others.length > 0 && (
        <>
          <OrDivider />
          <div className="flex flex-col gap-2">
            {others.map((other) => {
              const { text, icon: Icon } = SWITCH[other];
              return (
                <Button
                  key={other}
                  disabled={verify.isPending}
                  onClick={() => switchTo(other)}
                  className="h-10 w-full px-4"
                >
                  <Icon aria-hidden />
                  {t(text)}
                </Button>
              );
            })}
          </div>
        </>
      )}
      <Button
        variant="ghost"
        size="sm"
        onClick={() => onLeave(undefined)}
        className="h-8 self-center"
      >
        {t("auth.mfa.back")}
      </Button>
    </>
  );
}
