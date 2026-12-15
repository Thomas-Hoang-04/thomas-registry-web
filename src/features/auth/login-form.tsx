"use client";

import { browserSupportsWebAuthnAutofill } from "@simplewebauthn/browser";
import { useMutation } from "@tanstack/react-query";
import {
  CircleAlert,
  Eye,
  FingerprintPattern,
  LogOut,
  ShieldAlert,
  TriangleAlert,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { type SubmitEvent, useEffect, useId, useState } from "react";
import { toast } from "sonner";
import { Alert } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { useRouter } from "@/i18n/navigation";
import { errorKey } from "@/lib/errors";
import { cancelPasskeyLogin, login, passkeyLogin } from "./api";
import { loginAlert } from "./login-alert";

const ALERTS = {
  wrong: { tone: "danger", icon: CircleAlert, text: "auth.wrong" },
  tooMany: { tone: "strong", icon: TriangleAlert, text: "auth.tooMany" },
  blocked: { tone: "danger", icon: ShieldAlert, text: "auth.blocked" },
  systemAccount: {
    tone: "danger",
    icon: CircleAlert,
    text: "auth.systemAccount",
  },
  signedOut: { tone: "strong", icon: LogOut, text: "error.signedOut" },
  passkeyFailed: {
    tone: "danger",
    icon: CircleAlert,
    text: "auth.passkeyFailed",
  },
} as const;

const field =
  "h-10 w-full min-w-0 rounded-lg border border-input bg-surface px-3 text-foreground text-sm outline-none focus-visible:outline-3 focus-visible:outline-ring focus-visible:outline-offset-1";

export function LoginForm({ signedOut }: { signedOut: boolean }) {
  const t = useTranslations();
  const router = useRouter();
  const id = useId();
  const [showPassword, setShowPassword] = useState(false);
  const [failure, setFailure] = useState<Error | null>(null);
  const signIn = useMutation({
    mutationFn: login,
    onSuccess: () => router.replace("/"),
    onError: (error) => {
      if (!loginAlert(error)) toast.error(t(`error.${errorKey(error)}`));
    },
  });
  const passkey = useMutation({
    mutationFn: passkeyLogin,
    onSuccess: () => router.replace("/"),
    onError: (error, autofill) => {
      if (!autofill && !loginAlert(error))
        toast.error(t(`error.${errorKey(error)}`));
    },
  });
  const startPasskey = passkey.mutate;
  const shown =
    (failure && loginAlert(failure)) || (signedOut ? "signedOut" : undefined);
  const alert = shown && ALERTS[shown];

  useEffect(() => {
    browserSupportsWebAuthnAutofill().then((supported) => {
      if (supported) startPasskey(true, { onError: setFailure });
    });
    return cancelPasskeyLogin;
  }, [startPasskey]);

  function submit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    setFailure(null);
    const form = new FormData(event.currentTarget);
    signIn.mutate(
      {
        username: String(form.get("username")),
        password: String(form.get("password")),
      },
      { onError: setFailure },
    );
  }

  return (
    <>
      {alert && (
        <Alert tone={alert.tone} icon={alert.icon}>
          {t(alert.text)}
        </Alert>
      )}
      <form onSubmit={submit} className="flex flex-col gap-4">
        <div className="flex flex-col gap-2">
          <label htmlFor={`${id}-username`} className="font-medium text-sm">
            {t("auth.username")}
          </label>
          <input
            id={`${id}-username`}
            name="username"
            autoComplete="username webauthn"
            className={field}
          />
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor={`${id}-password`} className="font-medium text-sm">
            {t("auth.password")}
          </label>
          <div className="flex items-center gap-1 rounded-lg border border-input bg-surface pr-0.5">
            <input
              id={`${id}-password`}
              name="password"
              type={showPassword ? "text" : "password"}
              autoComplete="current-password"
              className="h-9.5 min-w-0 flex-1 bg-transparent px-3 text-foreground text-sm outline-none focus-visible:outline-3 focus-visible:outline-ring focus-visible:outline-offset-2"
            />
            <Button
              variant="ghost"
              size="icon"
              aria-label={t(
                showPassword ? "auth.hidePassword" : "auth.showPassword",
              )}
              onClick={() => setShowPassword(!showPassword)}
              className="size-9"
            >
              <Eye />
            </Button>
          </div>
        </div>
        <Button
          type="submit"
          variant="primary"
          disabled={signIn.isPending}
          className="h-10 w-full px-4"
        >
          {t("auth.submit")}
        </Button>
      </form>
      <div className="flex items-center gap-3 text-muted-foreground text-xs">
        <span aria-hidden className="h-px flex-1 bg-border" />
        {t("auth.or")}
        <span aria-hidden className="h-px flex-1 bg-border" />
      </div>
      <div className="flex flex-col gap-2">
        <Button
          disabled={passkey.isPending && !passkey.variables}
          onClick={() => {
            setFailure(null);
            startPasskey(false, { onError: setFailure });
          }}
          className="h-10 w-full px-4"
        >
          <FingerprintPattern aria-hidden />
          {t("auth.passkey")}
        </Button>
        <p className="m-0 text-center text-muted-foreground text-xs">
          {t("auth.passkeyHint")}
        </p>
      </div>
    </>
  );
}
